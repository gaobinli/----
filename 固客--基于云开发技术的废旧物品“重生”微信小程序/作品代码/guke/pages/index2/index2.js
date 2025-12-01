Page({
  /**
   * 页面的初始数据
   */
  data: {
    circularlist1:[
      {
        src:'https://6761-gaobinli123-4gt0a6w3f5d2f627-1321360048.tcb.qcloud.la/image/%E8%BD%AE%E6%92%AD%E5%9B%BE1.jpg'
      },{
        src:'https://6761-gaobinli123-4gt0a6w3f5d2f627-1321360048.tcb.qcloud.la/image/%E8%BD%AE%E6%92%AD%E5%9B%BE2.jpg'
      },{
        src:'https://6761-gaobinli123-4gt0a6w3f5d2f627-1321360048.tcb.qcloud.la/image/%E8%BD%AE%E6%92%AD%E5%9B%BE3.jpg'
      },{
        src:'https://6761-gaobinli123-4gt0a6w3f5d2f627-1321360048.tcb.qcloud.la/image/%E8%BD%AE%E6%92%AD%E5%9B%BE4.jpg'
      }


    ]
  },
  puji:function(){
    wx.navigateTo({
      url: '../jingcai/jingcai',
    })
  },
  huanbao:function(){
    wx.navigateTo({
      url: '../huanbao/huanbao',
    })
  },
  AI:function(){
    wx.navigateTo({
      url: '/pages/AI/AI'
    })
  },
  jingcai:function(){
    wx.navigateTo({
      url: '/pages/jingcaidetail/jingcaidetail'
    })
  },
  onShow(){
    if(typeof this.getTabBar==='function'&&this.getTabBar()){
      this.getTabBar().setData({
        selected:0
      })
    }
  },
  onLoad(options) {
    // wx.cloud.database().collection('message').get()
    // .then(res=>{
    //   // console.log(res);
    //   this.setData({
    //     msg:res.data[0],
    //     href:res.data[0].href
    //   })
    // })
    wx.cloud.database().collection('news').get()
    .then(res=>{
      this.setData({
        list:res.data
      })
    })
    wx.cloud.database().collection('tongzhi').get({
      success:res=>{
        console.log(res);
        this.setData({
          msglist:res.data
        })
      }
    })
  },
})
