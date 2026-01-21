$(function(){

    const visu_slide = $('.visu_slide');
    const visu_btm_list = $('.visu_btm_list');

    const visu_right = $('.right.visu_arrow');   // 오른쪽 버튼
    const visu_left = $('.left.visu_arrow');   // 왼쪽 버튼
    const play_Btn = $('.visu_btm_wrap li.controls_wrap .start.control');
    const stop_Btn = $('.visu_btm_wrap li.controls_wrap .stop.control');

    let slider_play = setInterval(auto, 6000);
    let slider_stop;

    
    first();


    function auto(){
        visu_right.trigger('click')
    }

    function first(){

        visu_slide.eq(0).addClass('On');
        
        
        slide_Event();
    }

    function slide_Event(){
        const on_slide = $('.visual_wrap>li.On'); // 활성화 된 슬라이드 저장.
        const idx = on_slide.index(); //활성화 된 슬라이드의 순서 값을 저장.
        const veil = on_slide.children('.visu_veil') //활성화 된 슬라이드의 자식. veil
        const txt_wrap = on_slide.children('.visu_txt_wrap');

        veil.animate({'width':'44%', 'opacity':'1'},1000);
        txt_wrap.delay(500).animate({'opacity':'1'},1000);

        visu_btm_list.eq(idx).addClass('Act'); 
    }

    
    visu_right.click(right);
    visu_left.click(left);
    visu_btm_list.click(bottom);
    stop_Btn.click(stop);
    play_Btn.click(play);


    function stop(){
        stop_Btn.fadeOut();
        play_Btn.fadeIn();

        slider_stop = clearInterval(slider_play);
    }

    function play(){
        stop_Btn.fadeIn();
        play_Btn.fadeOut();

        slider_play = setInterval(auto, 6000);
    }

    function right(){
        const idx = $('.visual_wrap>li.On').index();

        reset();

        if(idx<2){
            visu_slide.eq(idx+1).addClass('On');
        }
        
        if(idx==2){
            visu_slide.eq(0).addClass('On');
        }

        slide_Event();
    }

    function left(){
        const idx = $('.visual_wrap>li.On').index()

        reset();

        if(idx>0){
            visu_slide.eq(idx-1).addClass('On');
        }

        if(idx==0){
            visu_slide.eq(2).addClass('On');
        }

        slide_Event();

    }

    function bottom(){
        const idx = $(this).index();

        reset();
        visu_slide.eq(idx).addClass('On');

        slide_Event();
    }

    function reset(){
        visu_slide.removeClass('On');
        visu_btm_list.removeClass('Act');
        
        visu_slide.children('.visu_veil').animate({'width':'0%', 'opacity':'0'},1000);

        visu_slide.children('.visu_txt_wrap').animate({'opacity':'0'},1000);
    }











})