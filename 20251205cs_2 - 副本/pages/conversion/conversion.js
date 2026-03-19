Page({
  data: {
    // 流量换算
    flowGpm: 1,        // 加仑/分钟
    flowLmin: 3.79,     // 升/分钟
    flowM3h: 0.23,      // 立方米/小时
    
    // 功率换算
    powerHp: 1,         // 马力
    powerKw: 0.75,      // 千瓦
    
    // 压力换算
    pressureBar: 1,     // 巴
    pressureMpa: 0.1,   // 兆帕
    pressurePsi: 14.5   // 磅/平方英寸
  },

  // 流量换算事件处理
  onFlowGpmInput(e) {
    let value = e.detail.value;
    if (e.currentTarget.dataset.value !== undefined) {
      value = e.currentTarget.dataset.value;
    }
    this.setData({ flowGpm: value === '' ? 0 : parseFloat(value) });
  },

  onFlowLminInput(e) {
    let value = e.detail.value;
    if (e.currentTarget.dataset.value !== undefined) {
      value = e.currentTarget.dataset.value;
    }
    this.setData({ flowLmin: value === '' ? 0 : parseFloat(value) });
  },

  onFlowM3hInput(e) {
    let value = e.detail.value;
    if (e.currentTarget.dataset.value !== undefined) {
      value = e.currentTarget.dataset.value;
    }
    this.setData({ flowM3h: value === '' ? 0 : parseFloat(value) });
  },

  // 功率换算事件处理
  onPowerHpInput(e) {
    let value = e.detail.value;
    if (e.currentTarget.dataset.value !== undefined) {
      value = e.currentTarget.dataset.value;
    }
    this.setData({ powerHp: value === '' ? 0 : parseFloat(value) });
  },

  onPowerKwInput(e) {
    let value = e.detail.value;
    if (e.currentTarget.dataset.value !== undefined) {
      value = e.currentTarget.dataset.value;
    }
    this.setData({ powerKw: value === '' ? 0 : parseFloat(value) });
  },

  // 压力换算事件处理
  onPressureBarInput(e) {
    let value = e.detail.value;
    if (e.currentTarget.dataset.value !== undefined) {
      value = e.currentTarget.dataset.value;
    }
    this.setData({ pressureBar: value === '' ? 0 : parseFloat(value) });
  },

  onPressureMpaInput(e) {
    let value = e.detail.value;
    if (e.currentTarget.dataset.value !== undefined) {
      value = e.currentTarget.dataset.value;
    }
    this.setData({ pressureMpa: value === '' ? 0 : parseFloat(value) });
  },

  onPressurePsiInput(e) {
    let value = e.detail.value;
    if (e.currentTarget.dataset.value !== undefined) {
      value = e.currentTarget.dataset.value;
    }
    this.setData({ pressurePsi: value === '' ? 0 : parseFloat(value) });
  },

  // 流量换算函数
  convertFlowGpm() {
    const { flowGpm } = this.data;
    const gpm = parseFloat(flowGpm);
    if (isNaN(gpm)) return;
    const flowLmin = parseFloat((gpm * 3.78541).toFixed(2));
    const flowM3h = parseFloat((gpm * 0.227125).toFixed(2));
    this.setData({ flowLmin, flowM3h });
  },

  convertFlowLmin() {
    const { flowLmin } = this.data;
    const lmin = parseFloat(flowLmin);
    if (isNaN(lmin)) return;
    const flowGpm = parseFloat((lmin * 0.264172).toFixed(2));
    const flowM3h = parseFloat((lmin * 0.06).toFixed(2));
    this.setData({ flowGpm, flowM3h });
  },

  convertFlowM3h() {
    const { flowM3h } = this.data;
    const m3h = parseFloat(flowM3h);
    if (isNaN(m3h)) return;
    const flowGpm = parseFloat((m3h * 4.40287).toFixed(2));
    const flowLmin = parseFloat((m3h * 16.6667).toFixed(2));
    this.setData({ flowGpm, flowLmin });
  },

  // 功率换算函数
  convertPowerHp() {
    const { powerHp } = this.data;
    const hp = parseFloat(powerHp);
    if (isNaN(hp)) return;
    const powerKw = parseFloat((hp * 0.7457).toFixed(2));
    this.setData({ powerKw });
  },

  convertPowerKw() {
    const { powerKw } = this.data;
    const kw = parseFloat(powerKw);
    if (isNaN(kw)) return;
    const powerHp = parseFloat((kw * 1.34102).toFixed(2));
    this.setData({ powerHp });
  },

  // 压力换算函数
  convertPressureBar() {
    const { pressureBar } = this.data;
    const bar = parseFloat(pressureBar);
    if (isNaN(bar)) return;
    const pressureMpa = parseFloat((bar * 0.1).toFixed(2));
    const pressurePsi = parseFloat((bar * 14.5038).toFixed(2));
    this.setData({ pressureMpa, pressurePsi });
  },

  convertPressureMpa() {
    const { pressureMpa } = this.data;
    const mpa = parseFloat(pressureMpa);
    if (isNaN(mpa)) return;
    const pressureBar = parseFloat((mpa * 10).toFixed(2));
    const pressurePsi = parseFloat((mpa * 145.038).toFixed(2));
    this.setData({ pressureBar, pressurePsi });
  },

  convertPressurePsi() {
    const { pressurePsi } = this.data;
    const psi = parseFloat(pressurePsi);
    if (isNaN(psi)) return;
    const pressureBar = parseFloat((psi * 0.0689476).toFixed(2));
    const pressureMpa = parseFloat((psi * 0.00689476).toFixed(2));
    this.setData({ pressureBar, pressureMpa });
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