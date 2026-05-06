		function slide1(){
			document.getelementById('slide').src="jquery/a5.jpg";
				setTimeout("slide2()", 2000)
		}

		function slide2(){
			document.getElementById('slide').src="jquery/a6.jpg";
				setTimeout("slide2()", 2000)
		}

		function slide3(){
			document.getElementById('slide').src="jquery/a2";
				setTimeout("slide3()", 2000)
		}
		
		function slide4(){
			document.getElementById('slide').src="jquery/a3";
				setTimeout("slide1()", 2000)
		}