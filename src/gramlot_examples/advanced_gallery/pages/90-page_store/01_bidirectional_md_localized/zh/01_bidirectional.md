# 双向Bag绑定

两个dataBinder节点将服务器order映射到view.order和view.mirror。快照初始化先于实时变化进行。

1. 将第一个数量改为5并离开该字段：第二个变为5，总额变为62.50。
2. 将第二个数量改为3：第一个跟随，服务器总额变为37.50。
3. 输入-1：控制器写入错误状态，保留先前的有效总额。
4. 输入4以恢复。

独立的PageStore在main中构建其recipe。其dataController响应order.quantity并写入总额和状态。不需要dataSetter、客户端计算或RPC。发起的绑定被排除在变化回声之外；另一个绑定接收它。
