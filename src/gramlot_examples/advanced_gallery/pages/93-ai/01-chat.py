"""AI chat using the shared ChatPane and dataBinder request/feedback contract."""
import asyncio
import json
from uuid import uuid4
from genro_bag import Bag
from gramlot import ChatPageStore, GramlotBuilder
from gramlot_examples.gallery import GalleryPage
from gramlot_examples.trials.ai.environment import SessionUsage, Unavailable, unavailable_notice
from gramlot_examples.trials.chat.composition import chat_frame
from gramlot_examples.trials.chat.anthropic_chat import ChatError, get_provider, user_content
from gramlot_examples.trials.chat.openai_images import get_images
from gramlot_examples.trials.chat.prompts import system_prompt


class Page(GalleryPage):
    title = 'Conversation lab'

    def main(self, root):
        try:
            models, image_models = get_provider().models, get_images().models
        except Unavailable as error:
            unavailable_notice(root, str(error))
            return
        chat_frame(root, datapath='chat', models=models,
                   image_models=image_models, height='100dvh', id='chat-frame')


class PageStore(ChatPageStore):
    def main(self, root):
        super().main(root)
        self.usage = SessionUsage()
        self.unavailable = None
        try:
            models, image_models = get_provider().models, get_images().models
        except Unavailable as error:
            self.unavailable = str(error)
            return
        root.dataSetter('configuration', Bag(dict(title='', instructions='', notes='')))
        root.dataSetter('settings', Bag(dict(model=next(iter(models)),
                        effort='default', imageModel=next(iter(image_models)))))
        root.dataSetter('providerContext', Bag())
        root.dataSetter('turns', 0)
        root.dataSetter('notice', '')

    def reset_conversation(self, chat_id):
        super().reset_conversation(chat_id)
        self.data.set_item('configuration', Bag(dict(title='', instructions='', notes='')))
        self.data.set_item('providerContext', Bag())
        self.data.set_item('turns', 0)
        self.data.set_item('notice', '')

    async def process_message(self, text):
        await self.run_sync(self.data.set_item, 'notice', '')
        try:
            return await self._answer(text)
        except (ChatError, Unavailable) as error:
            await self.run_sync(self.data.set_item, 'notice', str(error))
            raise

    async def _answer(self, text):
        if self.unavailable is not None:
            raise Unavailable(self.unavailable)
        if len(text) > 8000:
            raise ChatError('Enter a message between 1 and 8000 characters.')
        model, effort, image_model, configuration, context = await self.run_sync(self._turn_settings)
        try:
            system = system_prompt(configuration)
        except ValueError as error:
            raise ChatError(str(error)) from None
        refs = self.request_attachment_refs
        loop = asyncio.get_running_loop()

        # The provider clients block: their calls run in a worker thread through asyncio.to_thread.
        def feedback(status):
            asyncio.run_coroutine_threadsafe(self.feedback(status), loop).result()

        def resolve_files(refs):
            if sum(item.value.get_item('size') for item in refs) > 24*1024*1024:
                raise ChatError('The attachments exceed the model context budget.')
            return self.attachment_contents(refs)
        image, warning = None, ''

        def generate_image(prompt):
            self.usage.count_image()
            feedback('Generating your image with OpenAI…')
            generated = get_images().generate(prompt, model=image_model)
            feedback('Image ready · completing the reply…')
            return generated

        def ask_model():
            history = Bag()
            for turn in context:
                content = turn.value
                if isinstance(content, Bag):
                    content = user_content(content.get_item('text'), resolve_files(content.get_item('attachments')))
                history.set_item(turn.label, content, _attributes=turn.attr)
            return get_provider().answer(text, history, model=model, effort=effort,
                                         system=system, generate_image=generate_image, attachments=resolve_files(refs))

        command, _, prompt = text.strip().partition(' ')
        self.usage.count_message()
        if command == '/image':
            if refs:
                raise ChatError('Use a chat message to read attachments. /image creates a new image without editing attachments.')
            image = await asyncio.to_thread(generate_image, prompt)
            response = f'Generated image: {prompt}'
        else:
            await self.feedback('Thinking with Anthropic…')
            result = await asyncio.to_thread(ask_model)
            response, image, warning = result.text, result.image, result.warning
        if not isinstance(response, str):
            raise TypeError('The responder must return text')
        await self.feedback('Preparing the response…')
        if image is not None:
            builder = GramlotBuilder()
            builder.root.div('=='+json.dumps(response), white_space='pre-wrap')
            builder.root.img(src=self.image_url(image), alt='Generated image',
                             width='100%', max_width='640px', height='auto', border_radius='14px')
            answer = builder.source
        else:
            answer = response
        await self.run_sync(self._keep_turn, text, refs, response, warning)
        return answer

    def _turn_settings(self):
        settings = self.data.get_item('settings')
        return (*(settings.get_item(key) for key in ('model', 'effort', 'imageModel')),
                self.data.get_item('configuration'), self.data.get_item('providerContext'))

    def _keep_turn(self, text, refs, response, warning):
        context = self.data.get_item('providerContext')
        context.set_item('m_'+uuid4().hex, Bag(dict(text=text, attachments=refs)) if refs else user_content(text, refs), _attributes=dict(role='user'))
        context.set_item('m_'+uuid4().hex, response, _attributes=dict(role='assistant'))
        self.data.set_item('turns', self.data.get_item('turns') + 1)
        self.data.set_item('notice', warning)
