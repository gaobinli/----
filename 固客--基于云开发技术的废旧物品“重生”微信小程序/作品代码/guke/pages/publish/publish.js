// pages/index1/publish.js
var that;
var db=wx.cloud.database();
Page({

  /**
   * 页面的初始数据
   */
  data: {
    content:'',
    textLength:0,
    images:[],
    maxCount:9,
    images_upload_success:[],
    images_upload_success_size:0
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    that=this;
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  },
  bindInput:function(e){
    that.setData({
      content:e.detail.value,
      textLength:e.detail.value.length
    })
  },
  chooseImage(){
    wx.chooseImage({
      count:that.data.maxCount,
      sizeType: ['original', 'compressed'],
      sourceType: ['album', 'camera'],
      success (res) {
        // tempFilePath可以作为img标签的src属性显示图片
        that.setData({
          images:res.tempFilePaths
        })
      }
    })
  },
  previewImage(e){
    wx.previewImage({
      current: that.data.images[e.currentTarget.dataset.index], // 当前显示图片的http链接
      urls: that.data.images // 需要预览的图片http链接列表
    })
  },
  uploadImage(index){
    wx.cloud.uploadFile({
      // 指定上传到的云路径
      cloudPath:'circle_'+new Date().getTime()+'_'+Math.floor(Math.random()*1000)+".jpg",
      // 指定要上传的文件的小程序临时文件路径
      filePath: that.data.images[index],
      // 成功回调
      success: res => {
        console.log(res.fileID)
        that.data.images_upload_success[index]=res.fileID;
        that.data.images_upload_success_size=that.data.images_upload_success_size+1;
        if(that.data.images_upload_success_size==that.data.images.length){
          console.log("success:",that.data.images_upload_success)
          that.circleAdd();
        }else{
          that.uploadImage(index+1);
        }
      },
      fail:err=>{
        that.currentComplete();
        wx.hideLoading()
        that.setData({
          images_upload_success:[],
          images_upload_success_size:0
        })
        wx.showToast({
          icon:'none',
          title: '图片上传失败，请重试',
        })
        
      }
    })
  },
  clickSend(){
    if(that.data.content.trim().length==0&&that.data.images.length==0){
      wx.showToast({
        icon:'none',
        title: '请发布带内容吧',
      })
      return;
    }
    wx.showLoading({
      title: '上传数据中...',
    })
    if(that.data.images.length>0){
      that.setData({
        images_upload_success:that.data.images
      })
      that.uploadImage(0)
    }else{
      that.circleAdd();
    }
  },
  circleAdd:function(){
    db.collection('circle').add({
      data:{
        content:that.data.content,
        images:that.data.images_upload_success,
        time:new Date(),
        loveList:[],
        commentList:[],
        userInfo:that.data.userInfo,

      }
    }).then(res=>{
      wx.hideLoading()
    }).catch(res=>{
      wx.hideLoading()
    })
  }
})