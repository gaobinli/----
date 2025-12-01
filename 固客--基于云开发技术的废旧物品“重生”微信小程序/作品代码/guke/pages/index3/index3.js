// pages/index3/index3.js
Page({

  /**
   * 页面的初始数据
   */
  data: {
    cateItems:[
      {
        cate_id:1,
        cate_name:'卫生清洁',
        children: [
          { 
            child_id: 1, 
            name: '非离子衣物乳化剂 去渍神器 白色衣服强力去污渍 油渍发黄 渗透清洁剂', 
            image: "https://6761-gaobinli123-4gt0a6w3f5d2f627-1321360048.tcb.qcloud.la/image/%E5%95%86%E5%9F%8E%E7%B4%A0%E6%9D%90/41.png.png",
            shuliang:'x1',
            jiage:'￥19.9',
            image1:'https://6761-gaobinli123-4gt0a6w3f5d2f627-1321360048.tcb.qcloud.la/image/%E5%95%86%E5%9F%8E%E7%B4%A0%E6%9D%90/%E5%88%86%E7%BB%84%202.png'
          }, 
          { 
            child_id: 2, 
            name: '非离子衣物乳化剂 去渍神器 白色衣服强力去污渍 油渍发黄 渗透清洁剂', 
            image: "https://6761-gaobinli123-4gt0a6w3f5d2f627-1321360048.tcb.qcloud.la/image/%E5%95%86%E5%9F%8E%E7%B4%A0%E6%9D%90/41.png.png",
            shuliang:'x1',
            jiage:'￥19.9',
            image1:'https://6761-gaobinli123-4gt0a6w3f5d2f627-1321360048.tcb.qcloud.la/image/%E5%95%86%E5%9F%8E%E7%B4%A0%E6%9D%90/%E5%88%86%E7%BB%84%202.png'  
          },
        ]
      },
      {
        cate_id:2,
        cate_name:'食物饮品'
      },
      {
        cate_id:3,
        cate_name:'户外运动'
      },
      {
        cate_id: 4,
        cate_name: '健康美容'
      },
      {
        cate_id: 5,
        cate_name: '环保服饰'
      },
      {
        cate_id: 6,
        cate_name: '有机植物'
      }
    ],
    curNav:1,
    curIndex:0
  },
  AI:function(){
    wx.navigateTo({
      url: '/pages/AI/AI'
    })
  },
  switchRightTab:function(e){
    let id = e.target.dataset.id,index=e.target.dataset.index;
    this.setData({
      curNav:id,
      curIndex:index
    })
  },
  onShow(){
    if(typeof this.getTabBar==='function'&&this.getTabBar()){
      this.getTabBar().setData({
        selected:1
      })
    }
  }

})