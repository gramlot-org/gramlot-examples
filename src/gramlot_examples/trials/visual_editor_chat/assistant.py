"""Example-local model loop, advanced only by acknowledged Source edits."""
import ast
import asyncio
import json
import logging
import os
from pathlib import Path
from functools import lru_cache
from uuid import uuid4
from genro_bag import Bag
from genro_tytx import from_tytx
from gramlot import ChatPageStore
from gramlot_examples.trials.ai.environment import AUTH_FAILED, MODELS, SessionUsage, Unavailable, allowed_models, provider_sdk, require
from .documentation import DocumentationIndex

_TOOLS = json.loads(Path(__file__).with_suffix(".tools.json").read_text(encoding="utf-8"))
EDIT_TOOL = _TOOLS["EDIT_TOOL"]
CODE_TOOL = _TOOLS["CODE_TOOL"]
ASSESS_TOOL = _TOOLS["ASSESS_TOOL"]
PREFLIGHT_SYSTEM = _TOOLS["PREFLIGHT_SYSTEM"]
CODE_SYSTEM = _TOOLS["CODE_SYSTEM"]
READ_TOOL = _TOOLS["READ_TOOL"]
SYSTEM = _TOOLS["SYSTEM"]


def source_outline(wire):
    source=from_tytx(wire)
    def outline(bag):
        return [dict(label=n.label,tag=n.node_tag,
                     attributes={k:v for k,v in n.attr.items() if k!='_meta'},
                     content=outline(n.value) if isinstance(n.value,Bag) else n.value)
                for n in bag.nodes]
    return outline(source)

class SourceAssistant:
    def __init__(self,client,documentation,allowed=None):
        self.client=client
        self.documentation=documentation
        self.models={m.id:m.display_name for m in client.models.list(limit=100)
                     if m.lifecycle=='active' and (allowed is None or m.id in allowed)}
        if not self.models:
            raise ValueError('No active Anthropic model is available' if allowed is None
                             else f'No model listed in {MODELS} is active for this key')

    def start(self,text,context,pending=None):
        return [dict(role='user',content=json.dumps(dict(instruction=text,
            mode=context.get_item('mode'),language=context.get_item('language'),code=context.get_item('code'),
            codeWritable=context.get_item('codeWritable') is True,pendingRequest=pending or [],
            selected=context.get_item('selected'),source=source_outline(context.get_item('source')),
            metadata=json.loads(context.get_item('schema')),documentationIndex=self.documentation.index()),ensure_ascii=False,default=str))]

    def step(self,messages,model,index,on_read=None,mode="source",language=None,code_writable=False):
        if mode not in {'source','code'}: raise ValueError('Unknown editing mode')
        if mode == 'code' and language not in {'python','javascript'}: raise ValueError('Unknown document language')
        edit_tool = CODE_TOOL if mode == 'code' else EDIT_TOOL
        if model not in self.models: raise ValueError('Choose an available model')
        reads=sum(block.get('name')=='read_gramlot_doc'
            for message in messages if message['role']=='assistant'
            for block in message['content'] if isinstance(block,dict))
        assessed=index>0  # Only browser-acknowledged edits advance the stored index.
        while True:
            available=[]
            if not assessed: available.append(ASSESS_TOOL)
            elif index<12: available.append(edit_tool)
            if reads<8: available.append(READ_TOOL)
            response=self.client.messages.create(model=model,max_tokens=8192,system=PREFLIGHT_SYSTEM + (CODE_SYSTEM if mode == "code" else SYSTEM),
                messages=messages,tools=available or [edit_tool],
                tool_choice=(dict(type='auto',disable_parallel_tool_use=True) if available else dict(type='none')))
            blocks=[b.model_dump(mode='json',exclude_none=True) for b in response.content]
            if response.stop_reason=='end_turn':
                return dict(text='\n'.join(b.text for b in response.content if b.type=='text'),
                            decision='clarify' if not assessed else 'done')
            if response.stop_reason!='tool_use': raise ValueError('The model did not complete its reply')
            calls=[b for b in response.content if b.type=='tool_use']
            if len(calls)!=1: raise ValueError('Expected one tool operation at a time')
            call=calls[0]
            if call.name=='assess_request' and not assessed:
                assessment=call.input
                if (not isinstance(assessment,dict) or set(assessment)!={'decision','message'}
                    or assessment['decision'] not in {'edit','code','clarify'}
                    or not isinstance(assessment['message'],str) or not assessment['message'].strip()):
                    raise ValueError('Expected a request assessment with a decision and message')
                decision=assessment['decision']
                if decision=='code' and (mode!='source' or not code_writable):
                    raise ValueError('Code can only be proposed from Source with an editable code document')
                if decision!='edit': return dict(text=assessment['message'],decision=decision)
                assessed=True
                messages.extend([dict(role='assistant',content=blocks),dict(role='user',content=[
                    dict(type='tool_result',tool_use_id=call.id,
                         content=json.dumps(dict(mode=mode,editingAllowed=True)))])])
                continue
            if call.name in {'edit_source','edit_code'} and not assessed:
                raise ValueError('Request assessment is required before editing')
            if call.name=='edit_code' and mode=='code' and index<12:
                if not isinstance(call.input,dict) or set(call.input)!={'content'} or not isinstance(call.input['content'],str):
                    raise ValueError('Expected the page-code draft content')
                content=call.input['content']
                if len(content.encode('utf-8')) > 2*1024*1024: raise ValueError('Page-code draft is too large')
                if language == 'python': ast.parse(content)
                return dict(operation=dict(operation='replace_code',content=content),callId=call.id,blocks=blocks)
            if call.name=='edit_source' and mode=='source' and index<12:
                validate_operation(call.input)
                return dict(operation=call.input,callId=call.id,blocks=blocks)
            if call.name!='read_gramlot_doc' or reads>=8:
                raise ValueError('Unsupported or exhausted tool request')
            reads+=1
            failed=False
            try:
                if not isinstance(call.input,dict) or set(call.input)-{'document','section'}:
                    raise ValueError('Use only document and section from the index')
                document=call.input.get('document')
                section=call.input.get('section')
                if not isinstance(document,str) or ('section' in call.input and not isinstance(section,str)):
                    raise ValueError('Document and section must be strings')
                result=self.documentation.read(document,section)
                if on_read is not None: on_read(result)
            except ValueError as error:
                result=dict(error=str(error))
                failed=True
            messages.extend([dict(role='assistant',content=blocks),dict(role='user',content=[
                dict(type='tool_result',tool_use_id=call.id,is_error=failed,
                     content=json.dumps(result,ensure_ascii=False))])])

def validate_operation(operation):
    if not isinstance(operation,dict) or set(operation)-{'operation','path','parent','tag','label','attributes','text'}:
        raise ValueError('Invalid Source operation')
    if operation.get('operation') not in {'insert','update','remove','move'} or not isinstance(operation.get('path'),str):
        raise ValueError('Invalid Source operation')
    attrs=operation.get('attributes',{})
    if not isinstance(attrs,dict) or any(not isinstance(k,str) or isinstance(v,(dict,list)) for k,v in attrs.items()):
        raise ValueError('Attributes must be scalar values')

@lru_cache(maxsize=1)
def get_assistant():
    # The core manuals come from GRAMLOT_DOCS_ROOT; the examples documents from this package.
    require('ANTHROPIC_API_KEY','GRAMLOT_DOCS_ROOT')
    anthropic = provider_sdk('anthropic')
    try:
        return SourceAssistant(anthropic.Anthropic(timeout=60,max_retries=0),
            DocumentationIndex(Path(os.environ['GRAMLOT_DOCS_ROOT']),Path(__file__).resolve().parents[2]),
            allowed=allowed_models())
    except anthropic.AuthenticationError:
        raise Unavailable(AUTH_FAILED) from None

class SourceAssistantStore(ChatPageStore):
    def __init__(self):
        super().__init__()
        self.loop=None
        self.edits=set()

    def main(self,root):
        super().main(root)
        self.usage=SessionUsage()
        try:
            models=get_assistant().models
        except Unavailable:
            return
        root.dataSetter('editing',Bag(dict(context=Bag(),operations=Bag(),ack=None,active=False,pendingRequest='[]',
            model=next(iter(models)))))
        root.dataSetter('providerContext',Bag())
        root.dataController(func='assistant_ack',ack='^editing.ack')

    def reset_conversation(self,chat_id):
        super().reset_conversation(chat_id)
        self.data.set_item('editing.pendingRequest','[]')

    async def process_message(self,text):
        # The model calls block: they run in a worker thread through asyncio.to_thread.
        self.loop=asyncio.get_running_loop()
        if self.request_attachment_refs: raise ValueError('Use text instructions for this Source editing trial')
        limit=await self.run_sync(self._start,text)
        if limit is not None: return limit
        try:
            result=await self._next()
            return result if result is not None else 'Editing started. Each change is validated in the editor before I continue.'
        except Exception:
            await self.run_sync(self._stop)
            raise

    def _start(self,text):
        assistant=get_assistant()
        if self.data.get_item('editing.active'): raise ValueError('An edit is already running')
        if self.data.get_item('editing.model') not in assistant.models: raise ValueError('Choose an available model')
        try:
            self.usage.count_message()
        except Unavailable as error:
            return str(error)
        context=self.data.get_item('editing.context')
        if not isinstance(context,Bag) or not context.get_item('source'): raise ValueError('The current Source is missing')
        self.data.set_item('providerContext',Bag(dict(run=context.get_item('run'),index=0,
            mode=context.get_item('mode') or 'source',language=context.get_item('language'),
            codeWritable=context.get_item('codeWritable') is True,instruction=text,
            model=self.data.get_item('editing.model'),messages=json.dumps(assistant.start(
                text,context,json.loads(self.data.get_item('editing.pendingRequest')))))))
        self.data.set_item('editing.operations',Bag())
        self.data.set_item('editing.active',True)
        return None

    def _stop(self):
        self.data.set_item('editing.active',False)
        self.data.set_item('chats.main.feedback','')

    async def _next(self):
        anthropic = provider_sdk('anthropic')
        state=await self.run_sync(self.data.get_item,'providerContext')
        index=state.get_item('index')
        await self.run_sync(self.data.set_item,'chats.main.feedback','Assessing request…' if index==0 else f'Preparing change {index+1}…')
        try:
            messages=json.loads(state.get_item('messages'))
            result=await asyncio.to_thread(get_assistant().step,messages,state.get_item('model'),index,on_read=self._reading,mode=state.get_item("mode"),language=state.get_item("language"),code_writable=state.get_item("codeWritable"))
        except anthropic.APIError:
            raise ValueError('Anthropic could not complete the request; applied changes remain visible') from None
        return await self.run_sync(self._keep_step,state,index,messages,result)

    def _keep_step(self,state,index,messages,result):
        state.set_item('messages',json.dumps(messages))
        if 'text' in result:
            pending=[]
            if result.get('decision') in {'code','clarify'}:
                pending=[*json.loads(self.data.get_item('editing.pendingRequest')),
                         dict(role='user',content=state.get_item('instruction')),
                         dict(role='assistant',content=result['text'])]
            self.data.set_item('editing.pendingRequest',json.dumps(pending,ensure_ascii=False))
            self._stop()
            return result['text']
        self.data.set_item('editing.pendingRequest','[]')
        state.set_item('callId',result['callId'])
        state.set_item('messages',json.dumps([*json.loads(state.get_item('messages')),dict(role='assistant',content=result['blocks'])]))
        self.data.set_item(f'editing.operations.op_{index}',json.dumps(result['operation']),
                           _attributes=dict(run=state.get_item('run'),index=index))
        return None

    def _reading(self,reference):
        # Runs in the worker thread of the model call.
        detail=reference.get('section','Contents')
        logging.getLogger(__name__).info('Documentation read: %s | %s | %s',
            reference['id'],detail,reference['digest'])
        asyncio.run_coroutine_threadsafe(self.run_sync(self.data.set_item,'chats.main.feedback',
            f"Reading {reference['title']}: {detail}"),self.loop).result()

    def assistant_ack(self,node,ack):
        if not isinstance(ack,Bag) or not self.data.get_item('editing.active'): return
        state=self.data.get_item('providerContext')
        if ack.get_item('run')!=state.get_item('run') or ack.get_item('index')!=state.get_item('index'): return
        if ack.get_item('stop'):
            self._finish('Editing stopped: '+ack.get_item('error'))
            return
        payload=dict(applied=ack.get_item('applied'),error=ack.get_item('error'),
                     mode=state.get_item('mode'),language=state.get_item('language'),code=ack.get_item('code'),
                     selected=ack.get_item('selected'),source=source_outline(ack.get_item('source')))
        messages=[*json.loads(state.get_item('messages')),dict(role='user',content=[dict(type='tool_result',
            tool_use_id=state.get_item('callId'),is_error=not ack.get_item('applied'),
            content=json.dumps(payload,ensure_ascii=False,default=str))])]
        state.set_item('messages',json.dumps(messages))
        state.set_item('index',state.get_item('index')+1)
        # A controller must not wait for the model: the next step runs as a task on the server loop.
        edit=asyncio.run_coroutine_threadsafe(self._continue(),self.loop)
        self.edits.add(edit)
        edit.add_done_callback(self.edits.discard)

    async def _continue(self):
        try:
            result=await self._next()
            if result is not None: await self.run_sync(self._finish,result)
        except Exception as error:
            await self.run_sync(self._finish,f'Editing stopped: {error}. Applied changes remain visible.')

    def close(self):
        super().close()
        for edit in list(self.edits): edit.cancel()

    def _finish(self,text):
        self._stop()
        self.data.get_item('chats.main.messages').set_item('m_'+uuid4().hex,text,
            _attributes=dict(role='assistant',author='Assistant'))
