window.onload = function () {

    setTimeout(function () {
        document.getElementById("loading").style.display = "none";
        document.getElementById("main").style.display = "block";
    },2500);

    const cat=document.createElement("div");
    cat.className="cat";
    cat.innerHTML="🐱";
    document.body.appendChild(cat);

    let clicks=0;

    cat.onclick=function(){

        clicks++;

        cat.innerHTML="😸";

        setTimeout(()=>{
            cat.innerHTML="🐱";
        },400);

        if(clicks>=3){

            document.getElementById("secret").innerHTML=
            "💚🐾 مفاجأة سرية!<br><br>من لجين إلى منمن... ستبقين دائمًا من أجمل الأشخاص في حياتي. 🤍";

        }

    };

    document.getElementById("giftButton").onclick=function(){

        alert("🎁🐱\n\nعيد ميلاد سعيد يا منمن 💚\n\nأتمنى أن تكون سنتك الـ21 مليئة بالسعادة والقطط اللطيفة. 🐾\n\nمن لجين 🤍");

    };

    document.getElementById("musicButton").onclick=function(){

        alert("🎵 هنا سنضيف موسيقى البيانو لاحقًا.");

    };

};
