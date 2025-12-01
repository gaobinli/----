// pages/index1/index1.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    messages: [],
    meauList:['你好','清空对话'],
    content:"",
    access_token:"",
    status:0//0表示可以发送内容 1表示不可以发送
  },
  //获取用户内容
  getUserInput(e){
      let content=e.detail.value;
      this.setData({
        content
      })
  },
  //用户点击提交
  submit(){
    let content=this.data.content
    let messages=this.data.messages
    if(!content){
      wx.showToast({
        title: '请输入内容',
        icon:'none'
      })
      return;
    }
    messages.push({
        role:"user",
        image:"https://6761-gaobinli123-4gt0a6w3f5d2f627-1321360048.tcb.qcloud.la/image/%E5%BE%AE%E4%BF%A1%E5%9B%BE%E7%89%87_20240118160016.jpg",
        content
    })
    wx.setStorageSync('messages', messages)
    this.setData({
        messages,
        content:""
    })
    this.autoScroll()
    this.sendRequest(messages)
  },
  /**
   * 发送网络请求 从百度获取内容
   * @param {*} content 本次用户请求内容
   * @param {*} messages 历史对话
   */
  sendRequest(messages){
    let access_token=this.data.access_token
    wx.showLoading({
        title:'',
    })
    this.setData({
        status:1
    })
    wx.request({
      url: `https://aip.baidubce.com/rpc/2.0/ai_custom/v1/wenxinworkshop/chat/completions?access_token=${access_token}`,
      method:"POST",
      header:{
        "Content-Type":"application/json"
      },
      data:{
          messages
      },
      success:(res=>{
          if(res.data.error_code){
            wx.hideLoading()
            wx.showToast({
              title: '错误，请重试',
              icon:'error'
            })
          }
          console.log('res',res);
          wx.hideLoading()
          let content=res.data.result
    let index = 0;
    let that = this
    messages.push({
        role:"assistant",
        image:"https://6761-gaobinli123-4gt0a6w3f5d2f627-1321360048.tcb.qcloud.la/image/%E5%B1%8F%E5%B9%95%E6%88%AA%E5%9B%BE%202024-09-07%20185520.png",
        content:""
    })
    let time = setInterval(() => {
            messages[messages.length - 1].content=content.substring(0, ++index)
            that.setData({
                messages,
            })
            this.autoScroll()
            
          if(index==content.length){
            wx.setStorageSync('messages', messages)
            that.setData({
                status:0
            })
            clearInterval(time)
            this.autoScroll()
          }
    },100);
      }),
      fail:(err=>{
          wx.hideLoading()
          wx.showToast({
            title: '错误，请重试',
            icon:'error'
          })
          console.log('err',err);
      })
    })
    return
    
  },


  /**
   * 生命周期函数--监听页面加载
   */
  onLoad: function (options) {
    
    let messages=wx.getStorageSync('messages')//从缓存获取历史记录
    if(messages){//存在缓存
        this.setData({
            messages
        })
    }else{
        this.setData({
            messages:[]
        })
        
    }
    this.autoScroll()
    if(wx.getStorageSync('tokenData')){
        let tokenData=wx.getStorageSync('tokenData')
        if(tokenData.expires_in<29.5*24*60*60){
            this.getToken()
        }else{
            this.setData({
                access_token:tokenData.access_token
            })
        }
    }else{
        this.getToken()
    }
  },
  getToken(){
      let grant_type="client_credentials"
      let client_id="BunavlwinI0VoocJ0R1MaF6V"
      let client_secret="zBJ39AjalROEzC5woqrl5kmbhyv2aV1O"
      wx.request({
        url: `https://aip.baidubce.com/oauth/2.0/token?grant_type=${grant_type}&client_id=${client_id}&client_secret=${client_secret}`,
        method:"POST",
        header:{
            "Content-Type":"application/json"
        },
        success:(res=>{
            let tokenData={
                access_token:res.data.access_token,
                expires_in:res.data.expires_in
            }
            this.setData({
                access_token:res.data.access_token
            })
            wx.setStorageSync('tokenData', tokenData)
        }),
        fail:(err=>{
            console.log('err');
        })
      })
  },
  //滚动到底部
  
  autoScroll(){
      let that = this;
      wx.createSelectorQuery().select('#communication').boundingClientRect(function(rect){
          wx.pageScrollTo({
              scrollTop:rect.height,
              duration:300//滑动速度
          })
          that.setData({
              scrollTop:rect.height - that.data.scrollTop
          });
      }).exec();
  },
  //复制对话
  copy(e){
      let content=e.currentTarget.dataset.content;
      wx.setClipboardData({
        data: content,
        success(res){
            wx.showToast({
              title: '已复制',
            })
        }
      })
  },
  //功能按钮选择
  chooseMeau(e){
      let type=e.currentTarget.dataset.type
      switch(type){
          case '清空对话':{
            wx.showModal({
              title: '确认清除历史对话',
              complete: (res) => {
                if (res.confirm) {
                  wx.removeStorageSync('messages')
                  this.onLoad()
                }
              }
            })
            break;
          }
          default:{
              this.setData({
                  content:type
              })
              this.submit()
          }    
      }
  },
  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady: function () {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow: function () {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide: function () {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload: function () {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh: function () {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom: function () {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage: function () {

  }
})