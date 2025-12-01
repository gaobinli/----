App({
  onLaunch:function(){
    wx.cloud.init({
      env:'gaobinli123-4gt0a6w3f5d2f627'
    })
    this.globalData = {};
    // wx.redirectTo({
    //   url: 'pages/start/start',
    // })
  },
  onPullDownRefresh() {
    setTimeout(() => {
      wx.stopPullDownRefresh() 
     // 初始化数据写在onshow里面的，这里就不用再请求数据了
    }, 500)
  },
  globalData:{
    openid:''
  }
})