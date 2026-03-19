Page({
  data: {
    pressure: 100,      // 压力（bar）
    flow: 8,           // 流量（L/min）
    num: 1,             // 喷嘴个数（n）
    nozzleDia: 1.16,     // 喷嘴孔径（mm）
    gunType: 'hard',     // 喷枪类型（hard/flexible）
    efficiency: 1.05,    // 喷嘴效率η
    indexNumber: 0.35     // 喷嘴索引号
  },

  // 输入框输入事件（压力）
  onPressureInput(e) {
    let value = e.detail.value;
    // 如果是通过清除按钮触发，使用data-value
    if (e.currentTarget.dataset.value !== undefined) {
      value = e.currentTarget.dataset.value;
    }
    this.setData({ pressure: value });
  },

  // 输入框输入事件（流量）
  onFlowInput(e) {
    let value = e.detail.value;
    // 如果是通过清除按钮触发，使用data-value
    if (e.currentTarget.dataset.value !== undefined) {
      value = e.currentTarget.dataset.value;
    }
    this.setData({ flow: value });
  },

  // 清空喷嘴孔径
  onClearNozzleDia() {
    this.setData({ nozzleDia: 0 });
  },

  // 清空喷嘴索引号
  onClearIndexNumber() {
    this.setData({ indexNumber: 0 });
  },

  // 计算喷嘴孔径  与计算喷嘴索引号
  calculateNozzleIndex() {
    const { pressure, flow, num, efficiency } = this.data;
    
    // 1.喷嘴孔径计算公式：D = √(q / (0.658 * n * √p ))* η
    // D: 喷嘴直径（mm）, P: 压力（bar）, q: 流量（L/min）, n: 喷嘴个数, η: 喷嘴效率
    const pressureNum = parseFloat(pressure);
    const flowNum = parseFloat(flow);
    const numNum = parseFloat(num);
    const efficiencyNum = parseFloat(efficiency);
    
    if (isNaN(pressureNum) || isNaN(flowNum) || isNaN(numNum) || isNaN(efficiencyNum)) return;
    
    const nozzleDia = Math.sqrt(flowNum / (0.658 * numNum * Math.sqrt(pressureNum)))*efficiencyNum;
    const nozzleDiaFixed = parseFloat(nozzleDia.toFixed(2)); // 保留2位小数
    
    // 2. 计算喷嘴索引号：Index Number = Nozzle Dia * 100
    // Index Number的值是喷嘴孔径Nozzle Dia的值乘以100
    const indexNumber = nozzleDiaFixed * 100;
    const indexNumberFixed = parseFloat(indexNumber.toFixed(0)); // 保留整数
    
    // 格式化为3位数字
    const indexNumberStr = String(Math.round(indexNumberFixed)).padStart(3, '0');

    this.setData({ 
      nozzleDia: nozzleDiaFixed ,
      indexNumber: indexNumberStr
     });
  },

  // 计算喷嘴索引号
  // calculateNozzleIndex1() {
  //   const { pressure, flow } = this.data;
    
  //   // 1. 计算喷嘴孔径：d = √(Q_total * 1000 / (p * 2.9))
  //   // Q_total: 总流量（L/min）, p: 压力（bar）
  //   const pressureNum = parseFloat(pressure);
  //   const flowNum = parseFloat(flow);
  //   if (isNaN(pressureNum) || isNaN(flowNum)) return;
    
  //   const nozzleDia = Math.sqrt((flowNum * 1000) / (pressureNum * 2.9));
  //   const nozzleDiaFixed = parseFloat(nozzleDia.toFixed(2)); // 保留2位小数
    
  //   // 2. 计算喷嘴索引号：Index Number = Nozzle Dia * 100
  //   // Index Number的值是喷嘴孔径Nozzle Dia的值乘以100
  //   const indexNumber = nozzleDiaFixed * 100;
  //   const indexNumberFixed = parseFloat(indexNumber.toFixed(0)); // 保留整数
    
  //   // 格式化为3位数字
  //   const indexNumberStr = String(Math.round(indexNumberFixed)).padStart(3, '0');
    
  //   this.setData({ 
  //     nozzleDia: nozzleDiaFixed,
  //     indexNumber: indexNumberStr 
  //   });
  // },

  // 点击"计算"按钮
  onCalculateTap() {
    this.calculateNozzleIndex();
  },

  // 点击"返回"按钮
  onBackTap() {
    wx.navigateBack(
      {
        url: '/pages/ca/ca'
      }
    ); // 跳转到主页面ca
  }
});