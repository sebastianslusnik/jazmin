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

var $heartArray = [
    $littleHeart1,
    $littleHeart2,
    $littleHeart3,
    $littleHeart4,
    $littleHeart5,
    $littleHeart6,
    $littleHeart7,
    $littleHeart8,
    $littleHeart9,
    $littleHeart10
];

var $headingText =
    new SplitText(
        ".heading",
        {
            type:"chars"
        }
    );

var $love = $('.love');
var $loveContainer =
    $(".love-container");

var $headingContainer =
    $(".heading-container");

var heartbeatTimeline;



TweenMax.to(
    $heart,
    1,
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

    // 3 teljes szívdobbanás
    // (0.15 + 0.25 + 0.15 + 1 = 1.55 mp)

    master.to(
        {},
        4.65,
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



    master

        .to(
            $loveContainer,
            1,
            {
                autoAlpha:1
            }
        )

        .fromTo(
            $love,
            1,
            {
                autoAlpha:1
            },
            {
                autoAlpha:0
            },
            "+=1"
        )

        .set(
            $headingContainer,
            {
                autoAlpha:1
            }
        )

        .set(
            $headingText,
            {
                autoAlpha:0
            }
        )

        .set(
            $headingText.chars,
            {
                autoAlpha:0,
                rotationY:180
            }
        )

        .staggerTo(
            $headingText.chars,
            0.8,
            {
                autoAlpha:1,
                rotationY:0
            },
            0.1
        )

        .staggerTo(
            $headingText.chars,
            0.8,
            {
                autoAlpha:0,
                rotationY:120
            },
            0.1,
            "+=1"
        )

        .set(
            $loveContainer,
            {
                autoAlpha:0
            }
        )

        .set(
            $headingContainer,
            {
                autoAlpha:0
            }
        )



        // leállítjuk a végtelen dobogást

        .add(function(){

            heartbeatTimeline.kill();

        })



        // végső nagyítás

        .to(
            $heart,
            2,
            {
                scale:50,
                ease:Power2.easeInOut
            }
        )



        // átirányítás

        .add(function(){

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