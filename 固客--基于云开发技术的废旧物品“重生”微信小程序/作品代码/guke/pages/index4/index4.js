var app = getApp()
var that;
var db=wx.cloud.database()
var _animation;
var _animationIndex=0;
var _animationIntervalId=-1;
const _ANIMATION_TIME=300;
Page({
  currentTab: 1,
  /**
   * 页面的初始数据
   */
  data: {
    currentTab:0,
    list:[],
    showOperationPannelIndex:-1,
    userInfo:{
      nickName:'秋之潇洒'
    },
    currentCircleIndex:-1,
    showCommentAdd:false,
    commentContent:'',
    heightBottom:'',
    refresh:false,
    loading:false,
    loadMore:false,
    haveMoreData:true,
    page:0,
    pageCount:10
  },
  onLoad: function (options) {
    // 页面初始化 options为页面跳转所带来的参数
    that=this;
},
stopAnimationInterval:function(){
  if(_animationIntervalId>0){
    clearInterval(_animationIntervalId);
    _animationIntervalId=0;
  }
},
refresh:function(){
  if(that.data.loading){
    return;
  }
  // wx.showToast({
  //   title: '正在刷新...',
  // })
  that.setData({
    refresh:true,
    // loading:true
  })
  that.startAnimationInterval();
  that.getList()
},
getList(){
  if(that.data.loading){
    return
  }else{
    that.setData({
      loading:true
    })
  }
  var currentPage=that.data.page;
  if(that.data.refresh){
    currentPage=0;
  }
  db.collection("circle")
  .orderBy('time','desc')
  .skip(that.data.pageCount*currentPage)
  .limit(that.data.pageCount)
  .get()
  .then(res=>{
    console.log("getList",res);
    if(that.data.refresh){
      that.setData({
        list:[]
      })
    }
    if(res.data.length>0){
      for(var i=0;i<res.data.length;i++){
        res.data[i].time=that.js_date_time(res.data[i].time)
        that.data.list.push(res.data[i])
      }
      that.setData({
        list:that.data.list
      })
      
      if(res.data.length==that.data.pageCount){
        that.setData({
          haveMoreData:true
        })
      }else{
        that.setData({
          haveMoreData:false
        })
      }
    }
    that.setData({
      refresh:false,
      loading:false,
      page:currentPage+1
    })
    that.stopAnimationInterval()
    // wx.hideLoading()
  })
  .catch(res=>{
    console.log(res);
    that.setData({
      refresh:false,
      loading:false
    })
    that.stopAnimationInterval()
    // wx.hideLoading()
  })
},
onReady(){
  _animationIndex=0;
  _animationIntervalId=-1;
  this.data.animation='';
  _animation=wx.createAnimation({
    duration:_ANIMATION_TIME,
    timingFunction:'linear',
    delay:0,
    transformOrigin:'50% 50% 0'
  })
  that.refresh();
},
onShow(){
  if(typeof this.getTabBar==='function'&&this.getTabBar()){
    this.getTabBar().setData({
      selected:3
    })
  }
},
//滑动切换
swiperTab: function (e) {
    console.log(e);
    this.setData({
        currentTab: e.detail.current
    });
},
AI:function(){
  wx.navigateTo({
    url: '/pages/AI/AI'
  })
},
//点击切换
clickTab: function (e) {
    var _this = this;
    if (_this.data.currentTab === e.target.dataset.current) {
        return false;
    } else {
        _this.setData({
            currentTab: e.target.dataset.current
        })
    }
},
rotateAni:function(n){
  _animation.rotate(120*(n)).step()
  this.setData({
    animation:_animation.export()
  })
},
stopAnimationInterval:function(){
  if(_animationIntervalId>0){
    clearInterval(_animationIntervalId);
    _animationIntervalId=0;
  }
},
startAnimationInterval: function () {
  var that = this;
  that.rotateAni(++_animationIndex); // 进行一次旋转
  _animationIntervalId = setInterval(function () {
    that.rotateAni(++_animationIndex);
  }, _ANIMATION_TIME); // 每间隔_ANIMATION_TIME进行一次旋转
},
onReachBottom() {
  if(that.data.loading){
    return
  }else{
    that.setData({
      loadMore:true
    })
    setTimeout(()=>{
      that.getList();
    },3000)
  }
},
showOperationPannel:function(e){
  console.log(e);
  var index=e.currentTarget.dataset.index;
  if(that.data.showOperationPannelIndex==index){
    that.setData({
      showOperationPannelIndex:-1
    })
  }else{
    that.setData({
      showOperationPannelIndex:index
    })
  }
},
clicklove(e){
  var index=e.currentTarget.dataset.index;
  var circleData=that.data.list[index];
  var loveList=circleData.loveList;
  var isHaveLove=false;
  for(var i=0;i<loveList.length;i++){
    if(that.data.userInfo.nickName==loveList[i].nickName){
      isHaveLove=true;
      loveList.splice(i,1);
      wx.cloud.callFunction({
        name:'updateCirclelove',
        data:{
          type:0,
          circleId:circleData.nickName
        }
      })
      .then(res=>{
        console.log("取消赞成",res);
      })
      .catch(err=>{
        console.log("取消赞成",err);
      })
      circleData.isLove=false;
      break;
    }
  }
  if(!isHaveLove){
    loveList.push({nickName:that.data.userInfo.nickName})
    wx.cloud.callFunction({
      name:'updateCirclelove',
      data:{
        type:1,
        circleId:circleData.nickName,
        nickName:that.data.userInfo.nickName
      }
    })
    .then(res=>{
      console.log("取消赞成",res);
    })
    .catch(err=>{
      console.log("取消赞成",err);
    })
    circleData.isLove=true;
  }
  that.setData({
    list:that.data.list,
    showOperationPannelIndex:-1
  })
},
clickComment(e){
  that.setData({
    currentCircleIndex:e.currentTarget.dataset.index,
    showCommentAdd:true,
    showOperationPannelIndex:-1
  })
},
bindInput(e){
  that.setData({
    commentContent:e.detail.value
  })
},
bindFocus(e){
  that.setData({
    heightBottom:e.detail.height
  })
},
clickSend(e){
  var circleData=that.data.list[that.data.currentCircleIndex];
  var commentList=circleData.commentList;
  var commentData={};
  commentData.nickName=that.data.userInfo.nickName+":";
  commentData.content=that.data.commentContent;
  commentList.push(commentData);
  that.setData({
    list:that.data.list,
    showCommentAdd:false,
    commentContent:""
  })
},
gopublish:function(){
  wx.navigateTo({
    url: '../publish/publish',
  })
},
js_date_time(unixtime){
  var date = new Date(unixtime);
  var y= date.getFullYear();
  var m= date.getMonth()+ 1;
  m=m<10 ?('0'+ m): m;
  var d=date.getDate();
  d=d<10 ?('0'+ d):d;
  var h= date.getHours();
  h=h<10 ?('0'+ h): h;
  var minute = date.getMinutes();
  var second = date.getSeconds();
  minute =minute<10?('0'+ minute): minute;
  second =second<10 ?('0'+second):second;
  return y+'-'+m+'-'+d+' '+h+':'+minute+':'+second;
}
})