(function(){
  // Inventory filters (progressive enhancement: all cars show without JS)
  var f=document.getElementById('filters'), grid=document.getElementById('grid');
  if(f&&grid){
    f.hidden=false;
    var cards=[].slice.call(grid.children), count=document.getElementById('count');
    function apply(){
      var make=f.make.value, max=+f.max.value||Infinity, s=f.sort.value, shown=0;
      cards.sort(function(a,b){
        var d=a.dataset, e=b.dataset;
        if(s==='price-asc')return d.price-e.price;
        if(s==='price-desc')return e.price-d.price;
        if(s==='miles-asc')return (+d.miles||1e9)-(+e.miles||1e9);
        return e.year-d.year;
      }).forEach(function(c){
        var ok=(!make||c.dataset.make===make)&&(+c.dataset.price<=max);
        c.hidden=!ok; if(ok)shown++; grid.appendChild(c);
      });
      count.textContent=shown+(shown===1?' car':' cars')+' shown';
    }
    f.addEventListener('change',apply); apply();
  }
  // Vehicle photo gallery
  var main=document.getElementById('main-photo');
  if(main){
    document.querySelectorAll('.thumbs a').forEach(function(a){
      a.addEventListener('click',function(ev){
        ev.preventDefault(); main.src=a.dataset.full; main.alt=a.dataset.alt;
        document.querySelectorAll('.thumbs a').forEach(function(x){x.removeAttribute('aria-current')});
        a.setAttribute('aria-current','true');
      });
    });
  }
  // Inquiry form: pre-select car from ?car=, then send via form service or mailto
  var form=document.getElementById('inquiry');
  if(form){
    var m=location.search.match(/[?&]car=([a-z0-9-]+)/);
    if(m){form.car.value=m[1]; if(!form.message.value&&form.car.selectedIndex>0)
      form.message.value='Hi Eric, I\'m interested in the '+form.car.options[form.car.selectedIndex].dataset.label+'. Is it still available?';}
    form.addEventListener('submit',function(ev){
      var st=document.getElementById('form-status'), ep=form.dataset.endpoint, to=form.dataset.email;
      if(!form.phone.value&&!form.email.value){ev.preventDefault();st.textContent='Please add a phone number or email so Eric can reply.';form.phone.focus();return;}
      if(ep)return; // normal POST to the form service
      ev.preventDefault();
      if(!to){st.textContent='This form is not set up to send yet. Please use the phone or email above.';return;}
      var car=form.car.selectedIndex>0?form.car.options[form.car.selectedIndex].dataset.label:'General question';
      var body='Car: '+car+'\nName: '+form.name.value+'\nPhone: '+form.phone.value+'\nEmail: '+form.email.value+'\n\n'+form.message.value;
      location.href='mailto:'+encodeURIComponent(to)+'?subject='+encodeURIComponent('Inquiry: '+car)+'&body='+encodeURIComponent(body);
      st.textContent='Your email app should open with the message ready. If it doesn\'t, email '+to+' directly.';
    });
  }
})();
