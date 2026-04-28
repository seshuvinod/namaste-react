   let element=React.createElement('div',{id:'parent'},React.createElement('div',{id:'child'},[React.createElement('h1',{id:'child1',key:'a1'},'Hello1'),React.createElement('h1',{id:'child2',key:'a2'},'Hello2')]));
    let root=ReactDOM.createRoot(document.getElementById('root'));
    root.render(element);