// custom-tab-bar/tuqi.js
Component({

  /**
   * 组件的属性列表
   */
  properties: {

  },

  /**
   * 组件的初始数据
   */
  data: {
    selected:null,
    list:[
      {
        "text": "首页",
        "pagePath": "/pages/index2/index2",
        "iconPath": "/image/底部导航栏图标/未选中/首页.png",
        "selectedIconPath": "/image/底部导航栏图标/选中/首页.png"
      },
      {
        "text": "商城",
        "pagePath": "/pages/index3/index3",
        "iconPath": "/image/底部导航栏图标/未选中/商城.png",
        "selectedIconPath": "/image/底部导航栏图标/选中/商城.png"
      },
      {
        "text": "",
        "pagePath": "/pages/index1/index1",
        "iconPath": "/image/图片素材/logo.jpg",
        "selectedIconPath": "/image/图片素材/logo.jpg"
      },
      {
        "text": "社交",
        "pagePath": "/pages/index4/index4",
        "iconPath": "/image/底部导航栏图标/未选中/社交.png",
        "selectedIconPath": "/image/底部导航栏图标/选中/社交.png"
      },
      {
        "text": "个人",
        "pagePath": "/pages/undownload/undownload",
        "iconPath": "/image/底部导航栏图标/未选中/个人中心.png",
        "selectedIconPath": "/image/底部导航栏图标/选中/个人中心.png"
      }


    ]
  },

  /**
   * 组件的方法列表
   */
  methods: {
    switchTab(e){
      const {index,url}=e.currentTarget.dataset;
      if(this.data.selected==index||index==undefined)return ;
      wx.switchTab({
        url,
      })
    }
  }
})