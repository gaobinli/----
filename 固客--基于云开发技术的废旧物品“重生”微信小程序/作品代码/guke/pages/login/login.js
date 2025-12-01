// pages/login/login.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
  },
  onClickLogin:function(){

    // this.setData({
    //   isLoggedIn:true,
    // }),
    wx.navigateTo({
      url: '../index5/index5'
    })
  },
  onClickNotLogin:function(){
    // this.setData({
    //   isLoggedIn:false,
    // }),
    wx.navigateBack()({
    })
  }
  
})





