//题库
let titles = []
 let errorOptions = []
 let db = wx.cloud.database()
 Page({
   data:{
     percent:0,
     total: 0,
     isSelect:false,
     subject:null,
     userSelect:'',
     userScore:0,
     totalScore:-1,
     totalError:0,//用户答错了几道题
     current:1
   },
   onLoad(){
       db.collection('questions')
         .aggregate()
         .sample({
             size: 20
         })
         .end()
         .then(res=>{
            console.log('题库数据',res)
            titles = res.list
            let subject=titles[0]
           console.log('subject',subject)
           this.setData({
               subject,
               total: titles.length
           })
      })
    //    wx.cloud.database().collection('questions')
    //     //  .where({
    //     //      type: "单选"
    //     //  })
    //     //  .limit(3)
    //      .get()
         
   },
   //用户选择
   checkboxChange(e){
       console.log('多选题选择了',e.detail.value)
       this.setData({
         userSelect:e.detail.value
       })
   },
   //提交答题，并切换到下一题
   submit(){
     let userSelect = this.data.userSelect
     if(!userSelect || userSelect.length < 1){
       wx.showToast({
         icon:'none',
         title: '请做选择',
       })
       return
     }
      let currentNum = this.data.current
      //更新进度条
       this.setData({
         percent:((currentNum/ titles.length) * 100).toFixed(1)
       })
       console.log('用户选项',userSelect)
       console.log('正确答案',this.data.subject.answer)
       if(this.data.subject.answer.sort().toString() == userSelect.sort().toString()){
         console.log('用户答对了第' + currentNum + '道题')
         this.setData({
             userScore:this.data.userScore + 1
         })
       }else{
           //记录用户答错的题
           let subjectNow = this.data.subject
           subjectNow.userSelect=userSelect
           console.log('错题',subjectNow)
           errorOptions.push(subjectNow)
       }
       console.log('用户一共答对了' + this.data.userScore + '道题')
       if(currentNum+1>titles.length){
           let totalScore = (this.data.userScore / titles.length * 100).toFixed(1)
           console.log('用户总得分',totalScore)
           console.log('用户错题集',errorOptions)
           this.setData({
             totalScore:totalScore,
             totalError:errorOptions.length
           })
           wx.showToast({
             icon:'none',
             title: '已经是最后一道了',
           })
           return
       }
       let subject = titles[currentNum]
       this.setData({
           userSelect:'',
           subject,
           current:currentNum+1,
           isSelect:false,
           
       })
   },
   //去查看错题集
   seeError(){
       console.log('点击了查看错题集')
       //跳页之前存数据
       wx.setStorageSync('adam', errorOptions)
    //    wx.navigateTo({
    //      url: '/pages/errorOptions/errorOptions',
    //    })
    
       wx.switchTab({
         url: '/pages/errorOptions/errorOptions',
       })
   }
     
 })