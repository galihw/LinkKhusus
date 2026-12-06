function Print91hash(no,d1,c1,d2,c2,d3,c3,d4,nourut,arr){
	
	var dd1=document.getElementById(d1);
	var cc1=document.getElementById(c1);
	var dd2=document.getElementById(d2);
	var cc2=document.getElementById(c2);
	var dd3=document.getElementById(d3);
	var cc3=document.getElementById(c3);
	var dd4=document.getElementById(d4);
	const ctx1 = cc1.getContext("2d");ctx1.reset();ctx1.clearRect(0, 0, 1000, 1000);
	const ctx2 = cc2.getContext("2d");ctx2.reset();ctx2.clearRect(0, 0, 1000, 1000);
	const ctx3 = cc3.getContext("2d");ctx3.reset();ctx3.clearRect(0, 0, 1000, 1000);
	//console.log(cc1,cc2,cc3)
	dd1.innerHTML="";
	dd2.innerHTML="";
	dd3.innerHTML="";
	dd4.innerHTML="";
	cc1.width=0;cc1.height=0;
	cc2.width=0;cc2.height=0;
	cc3.width=0;cc3.height=0;
	
	dd1.removeAttribute("hidden");
	dd2.removeAttribute("hidden");
	dd3.removeAttribute("hidden");
	dd4.removeAttribute("hidden");
	cc1.removeAttribute("hidden");
	cc2.removeAttribute("hidden");
	cc3.removeAttribute("hidden");
	
	
	
	//dd1.innerHTML="<p>Bab 6 \u{2192} SPLDV Sosial </p>";
	dd1.innerHTML="";
	
	
	dd1.innerHTML=arr[0];
	dd2.innerHTML=arr[1];
	dd3.innerHTML=arr[2];
	dd4.innerHTML=arr[3];
	cc1.width=arr[5];
	cc1.height=arr[6];
	cc2.width=arr[8];
	cc2.height=arr[9];
	cc3.width=arr[11];
	cc3.height=arr[12];
	//cc1.value=arr[4];
	//cc2.value=arr[7];
	//cc3.value=arr[10];
	
	
	
	if(no==5){
		hidingElemen(cc2);
		hidingElemen(cc3);
		hidingElemen(dd3);
		loadingImage(cc1,cc1.width,cc1.height,arr[4])
		loadingImage(cc2,cc2.width,cc2.height,arr[7])
		loadingImage(cc3,cc3.width,cc3.height,arr[10])
	}else if(no==24){
		hidingElemen(cc2);
		hidingElemen(cc3);
		hidingElemen(dd3);
		loadingImage(cc1,cc1.width,cc1.height,arr[4])
		loadingImage(cc2,cc2.width,cc2.height,arr[7])
		loadingImage(cc3,cc3.width,cc3.height,arr[10])
	}else{
		hidingElemen(cc1);
		hidingElemen(cc2);
		hidingElemen(cc3);
		hidingElemen(dd2);
		hidingElemen(dd3);
	}
	
	function loadingImage(canv,wid,hei,base64){
		const ctx = cc1.getContext("2d");
		const img = new Image();
		img.onload = function () {
			ctx.clearRect(0, 0, wid, hei);
			ctx.drawImage(img, 0, 0, wid, hei);
		};
		img.src = base64;
	}
	
	function hidingElemen(elem){
		//hiding elemen
		elem.setAttribute("hidden", "hidden");
	}
}