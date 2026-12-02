var $body = $('body');

var $heart = $('#heart-svg');

var $littleHeart1 = $("#little-heart1");
var $littleHeart2 = $("#little-heart2");
var $littleHeart3 = $("#little-heart3");
var $littleHeart4 = $("#little-heart4");
var $littleHeart5 = $("#little-heart5");
var $littleHeart6 = $("#little-heart6");
var $littleHeart7 = $("#little-heart7");
var $littleHeart8 = $("#little-heart8");
var $littleHeart9 = $("#little-heart9");
var $littleHeart10 = $("#little-heart10");

var heartbeatTimeline;

TweenMax.set(
    $heart,
    {
        autoAlpha:1
    }
);



heartbeatTimeline =
    heartBeat(
        $heart,
        0.15,
        0.25,
        1
    );



startSequence();



function startSequence(){

    var master =
        new TimelineMax();



    // 2 teljes szívciklus
    // (0.15 + 0.25 + 0.15 + 1)
    // = 1.55 mp

    master.to(
        {},
        1.55,
        {}
    );



    master.add(function(){

        $body.addClass(
            'is-animating'
        );



        littleHeart(
            $littleHeart1,
            5,
            0
        );

        littleHeart(
            $littleHeart2,
            4,
            3
        );

        littleHeart(
            $littleHeart3,
            4,
            1
        );

        littleHeart(
            $littleHeart4,
            4,
            2
        );

        littleHeart(
            $littleHeart5,
            3,
            0.5
        );

        littleHeart(
            $littleHeart6,
            3,
            1.5
        );

        littleHeart(
            $littleHeart7,
            4,
            1
        );

        littleHeart(
            $littleHeart8,
            7,
            0.25
        );

        littleHeart(
            $littleHeart9,
            5,
            0.75
        );

        littleHeart(
            $littleHeart10,
            4,
            2
        );

    });



    // várunk amíg a leghosszabb
    // kis szív animáció lefut

    master.to(
        {},
        7.5,
        {}
    );



    // szívdobogás leáll

    master.add(function(){

        heartbeatTimeline.kill();

    });



    // végső nagyítás

    master.to(
        $heart,
        2,
        {
            scale:150,
            ease:Power3.easeInOut
        }
    );



    // átirányítás

    master.add(function(){

        window.location.href =
            "./info/";

    });

}



function littleHeart(
    variable,
    second1,
    time
){

    var littleHeartTimeline =
        new TimelineMax();

    littleHeartTimeline

        .to(
            variable,
            second1,
            {
                css:{
                    top:'-40%'
                },
                ease:Linear.easeNone
            },
            time
        )

        .fromTo(
            variable,
            2,
            {
                autoAlpha:0
            },
            {
                autoAlpha:1
            },
            time
        );

}



function heartBeat(
    variable,
    time1,
    time2,
    time3
){

    var heartTimeline =
        new TimelineMax({
            repeat:-1
        });

    heartTimeline

        .to(
            variable,
            time1,
            {
                scale:1.5
            }
        )

        .to(
            variable,
            time2,
            {
                scale:1
            }
        )

        .to(
            variable,
            time1,
            {
                scale:1.5
            }
        )

        .to(
            variable,
            time3,
            {
                scale:1
            }
        );

    return heartTimeline;
}