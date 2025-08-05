Shelly.addStatusHandler(function(e) {
  if (e.component === "input:0" || e.component === "input:1") {
    if (Shelly.getComponentStatus("input:0")["state"]) {
      Shelly.call("Number.set", {'id': 200, 'value': 2});
      Shelly.call("Light.Set", {"id": 0, "on": true, "brightness": 50});
    }else if (Shelly.getComponentStatus("input:1")["state"]) {
      Shelly.call("Number.set", {'id': 200, 'value': 3});
      Shelly.call("Light.Set", {"id": 0, "on": true, "brightness": 80});
    }else {
      Shelly.call("Number.set", {'id': 200, 'value': 1});
      Shelly.call("Light.Set", {"id": 0, "on": true, "brightness": 20});
    }
  }
});
