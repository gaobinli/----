Page({
  /**
   * 页面的初始数据
   */
  data: {
    navList: [
      {
        'src': 'https://6761-gaobinli123-4gt0a6w3f5d2f627-1321360048.tcb.qcloud.la/image/%E9%87%91%E5%88%9A%E6%A0%8F/%E8%A1%A3%E7%89%A9.png',
      },
      {
        'src': 'https://6761-gaobinli123-4gt0a6w3f5d2f627-1321360048.tcb.qcloud.la/image/%E9%87%91%E5%88%9A%E6%A0%8F/%E9%9E%8B%E9%9D%B4.png',
      },
      {
        'src': 'https://6761-gaobinli123-4gt0a6w3f5d2f627-1321360048.tcb.qcloud.la/image/%E9%87%91%E5%88%9A%E6%A0%8F/%E4%B9%A6%E7%B1%8D.png',
      },
      {
        'src': 'https://6761-gaobinli123-4gt0a6w3f5d2f627-1321360048.tcb.qcloud.la/image/%E9%87%91%E5%88%9A%E6%A0%8F/%E7%8E%A9%E5%85%B7.png',
      },
    ],
    nav1List: [
      {
        'src': 'https://6761-gaobinli123-4gt0a6w3f5d2f627-1321360048.tcb.qcloud.la/image/%E9%87%91%E5%88%9A%E6%A0%8F/%E5%AE%B6%E5%85%B7.png',
        'title': '家具'
      },
      {
        'src': 'https://6761-gaobinli123-4gt0a6w3f5d2f627-1321360048.tcb.qcloud.la/image/%E9%87%91%E5%88%9A%E6%A0%8F/%E8%AE%BE%E5%A4%87.png',
        'title': '设备'
      },
      {
        'src': 'https://6761-gaobinli123-4gt0a6w3f5d2f627-1321360048.tcb.qcloud.la/image/%E9%87%91%E5%88%9A%E6%A0%8F/%E7%94%B5%E5%99%A8.png',
        'title': '电器'
      },
    ]
  },
  onShow(){
    if(typeof this.getTabBar==='function'&&this.getTabBar()){
      this.getTabBar().setData({
        selected:2
      })
    }
  },
  huishou: function() {  
    wx.navigateTo({  
      url: '/pages/index6/index6'  
    })  
  }, 
  aixin: function() {  
    wx.navigateTo({  
      url: '/pages/index7/index7'  
    })  
  }, 
  yijian: function() {  
    wx.navigateTo({  
      url: '/pages/index8/index8'  
    })  
  },
  AI:function(){
    wx.navigateTo({
      url: '/pages/AI/AI'
    })
  },
  onPullDownRefresh() {
    
  }
})
