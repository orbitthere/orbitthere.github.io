// /js/script.js

document.addEventListener('DOMContentLoaded', () => {
    // --- 1. DOM 요소 선택 ---
    const gridContainer = document.querySelector('.grid-container');
    const linesOverlay = document.querySelector('.grid-lines-overlay');
    const sloganContainers = document.querySelectorAll('.slogan-container');
    const imgScrollWrapper = document.querySelector('.img-scroll-wrapper');
    const imageTrack = document.getElementById('image-track');
    const projectDescriptionContainer = document.querySelector('.project-description-container');
    const mobileProjectFeed = document.getElementById('mobile-project-feed');

    const elTitle = document.getElementById('p-title');
    const elCategory = document.getElementById('p-category');
    const elYear = document.getElementById('p-year');
    const elDesc = document.getElementById('p-description');
    const elCurrentNum = document.getElementById('current-num');
    const elTotalNum = document.getElementById('total-num');

    const btnPrev = document.querySelector('.button-col-1');
    const btnNextArrow = document.querySelector('.button-col-11-1');
    const btnNextMenu = document.querySelector('.button-col-11-2');

    const menuOverlay = document.getElementById('menu-overlay');
    const menuCloseBtn = document.getElementById('menu-close-btn');
    const menuProjectList = document.getElementById('menu-project-list');

    // --- 2. 상수 및 상태 변수 ---
    const COLUMN_COUNT = 11;
    const GUTTER_WIDTH_RATIO = 0.002;
    const ROW_HEIGHTS_RATIO = [0.015, 0.045, 0.91, 0.015, 0.015];
    const MAGENTA_COLOR = '#feccff';
    const LINE_THICKNESS = 1;
    const MOBILE_QUERY = '(max-width: 768px)';

    let lastProjectIndex = 0;
    let lastRandomColor = '';
    let mobileRevealObserver = null;

    const isMobile = () => window.matchMedia(MOBILE_QUERY).matches;

    // --- 3. 링크 심볼 설정 ---
    const linkSymbol = document.createElement('div');
    linkSymbol.classList.add('project-link-symbol');
    linkSymbol.style.backgroundColor = 'transparent';
    linkSymbol.style.borderRadius = '0';

    const titleContainer = document.querySelector('.project-info-container');
    if (titleContainer) {
        titleContainer.style.position = 'relative';
        titleContainer.appendChild(linkSymbol);
    }

    // --- 4. 프로젝트 데이터 시작 ---
    const projects = [{
            title: "post syntax poster 7",
            category: "personal project, poster",
            year: "2026",
            keywords: ["form+content+media"], 
            desc: `post syntax poster is a poster project that experiments with graphic design’s fundamental elements, namely form, content, and media, and the relationships between them. 

Each poster develops the thinking that underlies the series through the process of representing the same text in a different form. Text is continuously added, and the role of content shifts according to the purpose of form. The pure design elements that make up the posters take precedence over content in the hierarchy.
        
The decorations that obscure the text are inspired by Roland Barthes's concept of the "geno-song."        

(~˘▾˘)~ ♥ ~(˘▾˘~)

<span class="ko-text">post syntax poster는 내용, 형태, 매체라는 그래픽 디자인의 기본 요소와 그들의 관계를 다루는 포스터 실험이다.</span>

<span class="ko-text">각각의 포스터는 동일한 텍스트를 다른 형태로 표현하는 과정을 통해 포스터의 기반이 되는 사고를 발전시킨다. 텍스트는 계속 추가되며, 형태의 목적에 따라 내용의 역할도 지속적으로 달라진다. 포스터를 구성하는 순수 디자인 요소는 내용에 앞서는 위계를 가진다.</span>
        
<span class="ko-text">글자를 가리는 장식은 롤랑 바르트의 제노-노래(geno-song)의 개념에 착안한다.</span>`,
            media: ["/img/styleposter/style_7-1.jpg", "/img/styleposter/style_7-2.jpg", "/img/styleposter/style_7-3.jpg", "/img/styleposter/style_7-4.jpg"],
        },
        {
            title: "post syntax poster 6",
            category: "personal project, poster",
            year: "2026",
            keywords: ["form+content+media"], 
            desc: `post syntax poster is a poster project that experiments with graphic design’s fundamental elements, namely form, content, and media, and the relationships between them. 

Each poster develops the thinking that underlies the series through the process of representing the same text in a different form. Text is continuously added, and the role of content shifts according to the purpose of form. The pure design elements that make up the posters take precedence over content in the hierarchy.
        
The decorations that obscure the text are inspired by Roland Barthes's concept of the "geno-song."        

(~˘▾˘)~ ♥ ~(˘▾˘~)

<span class="ko-text">post syntax poster는 내용, 형태, 매체라는 그래픽 디자인의 기본 요소와 그들의 관계를 다루는 포스터 실험이다.</span>

<span class="ko-text">각각의 포스터는 동일한 텍스트를 다른 형태로 표현하는 과정을 통해 포스터의 기반이 되는 사고를 발전시킨다. 텍스트는 계속 추가되며, 형태의 목적에 따라 내용의 역할도 지속적으로 달라진다. 포스터를 구성하는 순수 디자인 요소는 내용에 앞서는 위계를 가진다.</span>
        
<span class="ko-text">글자를 가리는 장식은 롤랑 바르트의 제노-노래(geno-song)의 개념에 착안한다.</span>`,
            media: ["/img/styleposter/style_6-1.jpg", "/img/styleposter/style_6-2.jpg"],
        },
        {
            title: "post syntax poster 5",
            category: "personal project, poster",
            year: "2026",
            keywords: ["form+content+media"], 
            desc: `post syntax poster is a poster project that experiments with graphic design’s fundamental elements, namely form, content, and media, and the relationships between them. 

Each poster develops the thinking that underlies the series through the process of representing the same text in a different form. Text is continuously added, and the role of content shifts according to the purpose of form. The pure design elements that make up the posters take precedence over content in the hierarchy.
        
The decorations that obscure the text are inspired by Roland Barthes's concept of the "geno-song."        

(~˘▾˘)~ ♥ ~(˘▾˘~)

<span class="ko-text">post syntax poster는 내용, 형태, 매체라는 그래픽 디자인의 기본 요소와 그들의 관계를 다루는 포스터 실험이다.</span>

<span class="ko-text">각각의 포스터는 동일한 텍스트를 다른 형태로 표현하는 과정을 통해 포스터의 기반이 되는 사고를 발전시킨다. 텍스트는 계속 추가되며, 형태의 목적에 따라 내용의 역할도 지속적으로 달라진다. 포스터를 구성하는 순수 디자인 요소는 내용에 앞서는 위계를 가진다.</span>
        
<span class="ko-text">글자를 가리는 장식은 롤랑 바르트의 제노-노래(geno-song)의 개념에 착안한다.</span>`,
            media: ["/img/styleposter/style_5-1.jpg", "/img/styleposter/style_5-2.jpg", "/img/styleposter/style_5-3.jpg"],
        },
        {
            title: "post syntax poster 4",
            category: "personal project, poster",
            year: "2026",
            keywords: ["form+content+media"], 
            desc: `post syntax poster is a poster project that experiments with graphic design’s fundamental elements, namely form, content, and media, and the relationships between them. 

Each poster develops the thinking that underlies the series through the process of representing the same text in a different form. Text is continuously added, and the role of content shifts according to the purpose of form. The pure design elements that make up the posters take precedence over content in the hierarchy.
        
The decorations that obscure the text are inspired by Roland Barthes's concept of the "geno-song."        

(~˘▾˘)~ ♥ ~(˘▾˘~)

<span class="ko-text">post syntax poster는 내용, 형태, 매체라는 그래픽 디자인의 기본 요소와 그들의 관계를 다루는 포스터 실험이다.</span>

<span class="ko-text">각각의 포스터는 동일한 텍스트를 다른 형태로 표현하는 과정을 통해 포스터의 기반이 되는 사고를 발전시킨다. 텍스트는 계속 추가되며, 형태의 목적에 따라 내용의 역할도 지속적으로 달라진다. 포스터를 구성하는 순수 디자인 요소는 내용에 앞서는 위계를 가진다.</span>
        
<span class="ko-text">글자를 가리는 장식은 롤랑 바르트의 제노-노래(geno-song)의 개념에 착안한다.</span>`,
            media: ["/img/styleposter/style_4-1.jpg", "/img/styleposter/style_4-2.jpg"],
        },
        {
            title: "post syntax poster 3",
            category: "personal project, poster",
            year: "2026",
            keywords: ["form+content+media"], 
            desc: `post syntax poster is a poster project that experiments with graphic design’s fundamental elements, namely form, content, and media, and the relationships between them. 

Each poster develops the thinking that underlies the series through the process of representing the same text in a different form. Text is continuously added, and the role of content shifts according to the purpose of form. The pure design elements that make up the posters take precedence over content in the hierarchy.
        
The decorations that obscure the text are inspired by Roland Barthes's concept of the "geno-song."        

(~˘▾˘)~ ♥ ~(˘▾˘~)

<span class="ko-text">post syntax poster는 내용, 형태, 매체라는 그래픽 디자인의 기본 요소와 그들의 관계를 다루는 포스터 실험이다.</span>

<span class="ko-text">각각의 포스터는 동일한 텍스트를 다른 형태로 표현하는 과정을 통해 포스터의 기반이 되는 사고를 발전시킨다. 텍스트는 계속 추가되며, 형태의 목적에 따라 내용의 역할도 지속적으로 달라진다. 포스터를 구성하는 순수 디자인 요소는 내용에 앞서는 위계를 가진다.</span>
        
<span class="ko-text">글자를 가리는 장식은 롤랑 바르트의 제노-노래(geno-song)의 개념에 착안한다.</span>`,
            media: ["/img/styleposter/style_3-1.jpg", "/img/styleposter/style_3-2.jpg"],
        },
        {
            title: "post syntax poster 2",
            category: "personal project, poster",
            year: "2026",
            keywords: ["form+content+media"], 
            desc: `post syntax poster is a poster project that experiments with graphic design’s fundamental elements, namely form, content, and media, and the relationships between them. 

Each poster develops the thinking that underlies the series through the process of representing the same text in a different form. Text is continuously added, and the role of content shifts according to the purpose of form. The pure design elements that make up the posters take precedence over content in the hierarchy.
        
The decorations that obscure the text are inspired by Roland Barthes's concept of the "geno-song."        

(~˘▾˘)~ ♥ ~(˘▾˘~)

<span class="ko-text">post syntax poster는 내용, 형태, 매체라는 그래픽 디자인의 기본 요소와 그들의 관계를 다루는 포스터 실험이다.</span>

<span class="ko-text">각각의 포스터는 동일한 텍스트를 다른 형태로 표현하는 과정을 통해 포스터의 기반이 되는 사고를 발전시킨다. 텍스트는 계속 추가되며, 형태의 목적에 따라 내용의 역할도 지속적으로 달라진다. 포스터를 구성하는 순수 디자인 요소는 내용에 앞서는 위계를 가진다.</span>
        
<span class="ko-text">글자를 가리는 장식은 롤랑 바르트의 제노-노래(geno-song)의 개념에 착안한다.</span>`,
            media: ["/img/styleposter/style_2-1.jpg", "/img/styleposter/style_2-2.jpg", "/img/styleposter/style_2-3.jpg", "/img/styleposter/style_2-4.jpg"],
        },
        {
            title: "post syntax poster 1",
            category: "personal project, poster",
            year: "2026",
            keywords: ["form+content+media"], 
            desc: `post syntax poster is a poster project that experiments with graphic design’s fundamental elements, namely form, content, and media, and the relationships between them. 

Each poster develops the thinking that underlies the series through the process of representing the same text in a different form. Text is continuously added, and the role of content shifts according to the purpose of form. The pure design elements that make up the posters take precedence over content in the hierarchy.
        
The decorations that obscure the text are inspired by Roland Barthes's concept of the "geno-song."        

(~˘▾˘)~ ♥ ~(˘▾˘~)

<span class="ko-text">post syntax poster는 내용, 형태, 매체라는 그래픽 디자인의 기본 요소와 그들의 관계를 다루는 포스터 실험이다.</span>

<span class="ko-text">각각의 포스터는 동일한 텍스트를 다른 형태로 표현하는 과정을 통해 포스터의 기반이 되는 사고를 발전시킨다. 텍스트는 계속 추가되며, 형태의 목적에 따라 내용의 역할도 지속적으로 달라진다. 포스터를 구성하는 순수 디자인 요소는 내용에 앞서는 위계를 가진다.</span>
        
<span class="ko-text">글자를 가리는 장식은 롤랑 바르트의 제노-노래(geno-song)의 개념에 착안한다.</span>`,
            media: ["/img/styleposter/style_1-1.jpg", "/img/styleposter/style_1-2.jpg"],
        },
        {
            title: "promotion images",
            category: "personal project, digital",
            year: "2026",
            keywords: ["style"], 
            desc: `promotion images is a series of promotional images that examines graphic design’s media and textures in the digital environment, extracting the characteristics of the styles used in K-pop and reinterpreting them. 

All the images share the same text, but the styles in which it is expressed varies from images to image.                    

(~˘▾˘)~ ♥ ~(˘▾˘~)

<span class="ko-text">promotion images는 디지털 환경에서 그래픽 디자인의 매체와 질감을 탐구하고, 케이팝에서 사용하는 스타일의 특성을 추출하여 재해석하는 홍보용 이미지다.</span>

<span class="ko-text">모든 이미지가 공유하는 텍스트의 내용은 동일하며, 이를 표현하는 스타일은 달라진다.</span>`,
            media: ["/img/promotion/promotion_1.jpg", "/img/promotion/promotion_2.jpg","/img/promotion/promotion_3.jpg","/img/promotion/promotion_4.jpg","/img/promotion/promotion_5.jpg","/img/promotion/promotion_6.jpg","/img/promotion/promotion_7.jpg","/img/promotion/promotion_8.jpg", "/img/promotion/promotion_9.jpg", "/img/promotion/promotion_10.jpg"]
        },
        {
            title: "No surfing club",
            category: "personal project, SNS",
            year: "2024",
            desc: `No surfing club is a fictional club that exists only on Instagram.
        
1) Become known for a very distinctive style, or 2) have friends working inside the club scene, otherwise, getting commissioned to design club posters is difficult. So instead of waiting, I started my own club. The only content No surfing club offers is live show posters featuring font Transition that constantly morphs inside a hypercube. Recently, I have also been making unrestricted posters based on the keywords “dimension” and “transition.” No hierarchy, No refinement, and No obligation to be readable. The core concept of minority graphics is the main source of No Surfing Club, and the style of the club is continuously transitioning.
        
As a designer who produces content firsthand, I see No Surfing Club as an experiment in finding a sustainable way to survive as an independent designer.
        
(~˘▾˘)~ ♥ ~(˘▾˘~)

<span class="ko-text">No surfing club은 SNS상에서 운영되는 클럽이다.</span>
        
<span class="ko-text">1) 개성적인 스타일로 유명해지거나 2) 클럽 관계자인 지인을 통해서가 아니면 클럽의 포스터 수주를 받기는 힘들므로, 스스로 클럽을 운영하기로 했다. No surfing club이 제공하는 콘텐츠는 하이퍼큐브 속에서 변화하는 서체 Transition의 개별 글자를 보여주는 라이브 공연 포스터다. 현재는 한발 나아가 차원과 변화라는 폭넓은 컨셉을 가지고 포스터를 제작하고 있다. 위계 없음, 정제 없음, 읽을 수 없는 글자와 날 것의 그래픽을 선보이는 음지의 양식이라면 뭐든 사용하며, 유행하는 양식을 따라 그래픽 컨셉은 계속 달라진다.</span>
        
<span class="ko-text">이 프로젝트는 콘텐츠를 직접 생산하는 독립 디자이너로서 자생 방안을 찾는 실험이기도 하다.</span>`,
            media: ["https://player.vimeo.com/video/1169303778?badge=0&autopause=0&player_id=0&app_id=58479", "https://player.vimeo.com/video/1169303797?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479", "https://player.vimeo.com/video/1169303825?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"],
            link: "https://www.instagram.com/no.surfingclub",
            icon: "/img/icon/nsc_icon.svg",
            linkMsg: "sns"
        },
        {
            title: "meta-Canvas",
            category: "personal project, digital",
            year: "2025",
            keywords: ["hierarchy"], 
            desc: `meta-Canvas is a project that visualizes the hierarchies emerging between various graphic design media. The work comprises both essays which serve as commentaries and symbolic images. This project was made to be optimized for the Instagram format.

The first series defines the distinct characteristics of design as it materialized in digital or printed media. This inquiry began during a social media-based project, where the rapid consumption of digital works led me to doubt my identity as a designer. The project started from the idea that producing designs for print is a privilege reserved for a few designers.
            
Canvas<>background, Art<>work, Spectacle<>essence: these are the three thematic pairs of the first series
            
Moving forward, the project will continue to examine hierarchies within design themes and styles. My goal is to foster a critical awareness among fellow designers regarding systemic disparities within the field and to prompt a collective reconsideration of why these hierarchies exist.
            
(~˘▾˘)~ ♥ ~(˘▾˘~)

<span class="ko-text">meta-Canvas는 그래픽 디자인 매체간에 생겨나는 위계를 시각화한 프로젝트다. 작업의 기반이 되는 에세이와 기호로 이루어진 이미지가 있으며, 인스타그램 환경에 맞춰 작업되었다.</span>

<span class="ko-text">첫번째 시리즈는 디지털과 종이로 귀결되는 디자인 간의 특성 차이를 밝혀 특징지은 것이다. SNS를 기반으로 한 디지털 프로젝트를 진행하며, 빠르게 소모되는 작업을 만드는 과정에서 디자이너로서 정체성의 의문을 느낀 경험과 종이로 인쇄되는 디자인을 만드는 것은 일부 디자이너의 특권이라는 생각에서 시작됐다. 캔버스와 배경, 예술과 일, 환영과 본질이라는 대립되는 키워드이자 세 개의 주제로 이루어졌다.</span>`,
            media: ["/img/metacanvas/meta_1.jpg", "/img/metacanvas/meta_2.jpg", "/img/metacanvas/meta_3.jpg", "/img/metacanvas/meta_4.jpg"],
            //--- link: "metacanvas.html",
            //--- icon: "/img/icon/meta_icon.svg",
            //--- linkMsg: "essay"
        },
        {
            title: "Invisible visible",
            category: "personal project, book",
            year: "2025",
            desc: `Invisible visible is a project to define the area that cannot be assured as being observed identically between myself and others as the “inter-visible area,” and to visualize it.

This book contains the process of visualizing eye floaters, which are a representative example of the inter-visible area. I spent about six weeks observing eye floaters, recording them in writings and drawings, and recreating them into images, either by relying on those records or on memory alone.
            
During this process, I realized it was an unstable practice based on instinctive perception. I reflected this characteristic in the concept of the book.
            
To reflect the phenomenal characteristics of eye floaters, Invisible visible was printed on thin paper and remains unbound. This allows readers to observe the “invisible visible objects” by overlapping the pages of their choice.

(~˘▾˘)~ ♥ ~(˘▾˘~)

<span class="ko-text">Invisible visible은 나에게 보이지만 남에게 동일하게 보이는지 확신할 수 없는 대상을 가시 영역과 비가시 영역 사이에 있는 "간가시" 영역의 상태로 규정하고 시각화하는 작업이다. 이 책은 간가시적 상태의 한 예인 비문증을 시각적으로 재현한 내용을 담았다.</span>

<span class="ko-text">시각화의 목표는 사실에 가까운 재현과 재현된 상태를 기반으로 하는 소통이다. 내가 보고 재현한 것이 타인에게도 동일하게 보인다고 확인 받으면 그것은 가시적인 상태에 더 가까워질 수 있다. 시각화를 위해 약 6주간 간가시적 물질을 본 뒤 글과 그림으로 기록하고 이를 기반으로, 혹은 기억에 의존하여 재현하는 작업을 했다. 시각화에 이와 같은 방법을 사용하며 이것이 원초적인 감각에 기반한 불안정한 관찰과 재현임을 느꼈다. 이러한 작업의 특성을 책의 개념에 반영했다.</span>

<span class="ko-text">비문증을 현상적인 특성을 반영해서 Invisible visible은 얇은 종이에 인쇄한 뒤 제본하지 않았다. 독자는 원하는 페이지를 겹쳐가며 간가시 영역의 물질을 관찰할 수 있다.</span>`,
            media: ["/img/invisible/invisible_1.jpg", "/img/invisible/invisible_2.jpg", "/img/invisible/invisible_3.jpg", "/img/invisible/invisible_4.jpg", "/img/invisible/invisible_5.jpg"]
        },
        {
            title: "Transition book",
            category: "personal project, book",
            year: "2024",
            desc: `Transition is a typeface created for the branding of “No surfing club” project, which explores the visual expression of the third dimension through graphics.The typeface is named for its transition from a line form to a halftone through 3D modeling.

To emphasize the theme of the project, 'a secretive club without physical space,' the typeface was designed as a cryptic dingbat.
            
Transition was completed as a halftone pattern and consists of four versions: C, M, Y, and K. These versions, each derived from a single halftone pattern, can be combined to form 3D objects, while each version also functions independently. The angles and densities of the halftone patterns in each version are different, creating distinct visual effects.

(~˘▾˘)~ ♥ ~(˘▾˘~)

<span class="ko-text">No surfing club 프로젝트를 위해 제작한 암호 딩벳 서체 Transition의 제작 과정과 활용을 설명한 책. 선에서 입체로, 입체에서 망점으로 상태를 달리하는 Transition의 제작 과정에서 착안하여 이름을 붙였다. 망점으로 만들어진 모든 패밀리가 겹쳐졌을 때 깊이감을 드러내는 서체의 특징을 반영하여, 색상이 다른 텍스트를 겹쳐서 조판한 페이지가 삽입되었다.</span>

<span class="ko-text">러닝헤드는 목차가 더해질 때마다 서체의 버전을 겹쳐서 표현해 깊이감을 드러냈다. 서체가 주로 사용되는 디지털 환경을 암시하기 위해 텍스트의 양에 따라 서체의 크기가 달라지도록 조판했으며, 책의 판형 또한 모바일 환경과 같은 비율로 제작되었다.</span>
`,
            media: ["/img/transition/tran_1.jpg", "/img/transition/tran_2.jpg", "/img/transition/tran_3.jpg", "/img/transition/tran_4.jpg", "/img/transition/tran_5.jpg"],
            //--- link: "transition.html",
            //--- icon: "/img/icon/transition_icon.svg",
            //--- linkMsg: "full"
        },
        {
            title: "Form follows texture",
            category: "personal project, poster",
            year: "2024",
            keywords: ["form+content+media"], 
            desc: `Form follows texture is a project that explores digital textures to design objects that evoke the sensation of visual tactility. In the digital realm, any flat image can instantly transform into a texture, connecting these textures to form shapes.
           
(~˘▾˘)~ ♥ ~(˘▾˘~)

<span class="ko-text">Form follows texture는 시각적 촉감을 불러 일으키는 디지털 텍스처를 제작하고, 텍스처와 오브젝트의 관계를 실험하는 프로젝트다.</span>

<span class="ko-text">디지털 환경에서는 모든 평면 이미지가 곧바로 질감이 될 수 있다는 점에 착안하여 탐구를 시작했다. 자연환경에서 재현할 수 없는 6가지 질감을 주제로 촉각을 자극하는 형태를 생성했다.</span>`,
            media: ["/img/fft/fft_1.jpg", "/img/fft/fft_2.jpg", "/img/fft/fft_3.jpg", "/img/fft/fft_4.jpg"]
        },
        {
            title: "Soul Digital",
            category: "personal project, SNS",
            year: "2025",
            keywords: ["style"], 
            desc: `(~˘▾˘)~ ♥ ~(˘▾˘~)`,
            media: ["/img/souldigital/souldigital_0.jpg", "/img/souldigital/souldigital_1.jpg", "/img/souldigital/souldigital_2.jpg", "https://player.vimeo.com/video/1169305293?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479", "/img/souldigital/souldigital_4.jpg", "/img/souldigital/souldigital_5.jpg"],
            link: "https://www.instagram.com/souldigital.official",
            icon: "/img/icon/souldigital_icon.svg",
            linkMsg: "sns"
        },
        {
            title: "Spaceship",
            category: "personal project, poster",
            year: "2025",
            desc: `(~˘▾˘)~ ♥ ~(˘▾˘~)`,
            media: ["/img/spaceship/spaceship_1.jpg", "/img/spaceship/spaceship_2.jpg", "/img/spaceship/spaceship_3.jpg"]
        }
    ];

    // --- 5. 미디어 생성 공통 함수 ---
    function createProjectMediaElement(src, className) {
        const cleanSrc = src.replace(/&amp;/g, '&');
        let el;

        if (cleanSrc.includes('player.vimeo.com') || cleanSrc.includes('vimeo.com')) {
            el = document.createElement('iframe');
            const joiner = cleanSrc.includes('?') ? '&' : '?';
            el.src = `${cleanSrc}${joiner}autoplay=1&muted=1&loop=1&background=1`;
            el.setAttribute('frameborder', '0');
            el.setAttribute('allow', 'autoplay; fullscreen; picture-in-picture');
            el.setAttribute('allowfullscreen', '');
            el.style.aspectRatio = '16 / 9';
        } else if (cleanSrc.toLowerCase().endsWith('.mp4')) {
            el = document.createElement('video');
            el.src = cleanSrc;
            el.autoplay = true;
            el.muted = true;
            el.loop = true;
            el.playsInline = true;
        } else {
            el = document.createElement('img');
            el.src = cleanSrc;
            el.loading = 'lazy';
            el.decoding = 'async';
            el.alt = '';
        }

        el.classList.add(className);
        return el;
    }

    // --- 프로젝트 키워드 ---
    // 키워드별 색: 키워드를 추가하거나 이름을 바꾸려면 여기만 수정하면 됩니다
    const KEYWORD_COLORS = {
        "form+content+media": "#ff0b9c",   // 마젠타
        "style": "#2c82ff",   // 블루
        "hierarchy": "#c445ff"    // 퍼플
    };
    const KEYWORD_DEFAULT_COLOR = "#3f3f3f";   // 목록에 없는 키워드의 색

    // 현재 프로젝트 뒤에서 같은 키워드가 있는 가장 가까운 프로젝트 찾기
    // 뒤에 없으면 처음부터 찾아 가장 앞의 프로젝트로 돌아감
    function findNextProjectWithKeyword(word, fromIdx) {
        const hasWord = (i) => Array.isArray(projects[i].keywords) && projects[i].keywords.includes(word);

        for (let i = fromIdx + 1; i < projects.length; i++) {
            if (hasWord(i)) return i;
        }
        for (let i = 0; i < fromIdx; i++) {
            if (hasWord(i)) return i;
        }
        return -1;   // 이 키워드가 현재 프로젝트에만 있으면 이동하지 않음
    }

    function createKeywordList(keywords, projectIdx) {
        if (!Array.isArray(keywords) || keywords.length === 0) return null;

        const list = document.createElement('div');
        list.className = 'keyword-list';

        keywords.forEach((word) => {
            const tag = document.createElement('span');
            tag.className = 'keyword';
            tag.textContent = word;
            tag.style.setProperty('--kw-color', KEYWORD_COLORS[word] || KEYWORD_DEFAULT_COLOR);

            const nextIdx = findNextProjectWithKeyword(word, projectIdx);
            if (nextIdx !== -1) {
                tag.classList.add('is-linked');
                tag.addEventListener('click', () => scrollToProject(nextIdx));
            }

            list.appendChild(tag);
        });

        return list;
    }

    // --- 6. 이미지/영상/Vimeo 초기화 ---
    function initImages() {
        if (!imageTrack) return;
        imageTrack.innerHTML = '';

        projects.forEach((project, pIdx) => {
            const projectWrapper = document.createElement('div');
            projectWrapper.classList.add('project-wrapper');

            const isStreet = ["Iconic Icon", "Illegal Area", "Public Design Walk"].includes(project.title);
            if (isStreet) {
                Object.assign(projectWrapper.style, {
                    backgroundImage: "url('/img/street.svg')",
                    backgroundRepeat: 'repeat-x',
                    backgroundSize: 'auto 100%',
                    backgroundPosition: 'left center'
                });
            }

            project.media.forEach((src, mIdx) => {
                const el = createProjectMediaElement(src, 'project-image');
                el.dataset.projectIdx = pIdx;
                el.dataset.isLastInProject = (mIdx === project.media.length - 1);
                projectWrapper.appendChild(el);
            });

            if (project.title === "No surfing club") {
                const overlayContainer = document.createElement('div');
                overlayContainer.classList.add('nsc-overlay-container');
                for (let i = 1; i <= 8; i++) {
                    const overlayImg = document.createElement('img');
                    overlayImg.src = `/img/nsc/sticker/stickers_${i}.png`;
                    overlayImg.alt = '';
                    overlayImg.classList.add('nsc-random-img', `img-${i}`);
                    overlayContainer.appendChild(overlayImg);
                }
                projectWrapper.appendChild(overlayContainer);
            }

            imageTrack.appendChild(projectWrapper);
        });
    }

    // --- 7. 모바일 전용 프로젝트 피드 ---
    function createMobileProjectFeed() {
        if (!mobileProjectFeed || mobileProjectFeed.dataset.ready === 'true') return;

        // [요청 2] 모바일 버전에서 홈페이지의 배경색이 노란색, 초록색, 하늘색 중 하나로 랜덤 설정
        if (isMobile()) {
            const colors = ['#fdffde', '#edffdc', '#e1fffb']; // 각각 노란색(--bg-yellow), 초록색(--bg-green), 하늘색(--bg-blue)의 값
            const randomColor = colors[Math.floor(Math.random() * colors.length)];

            // CSS 미디어 쿼리 내에서 #fff로 강제 지정되어 있는 주요 컨테이너 요소들의 배경색을 한 번에 변경
            document.querySelectorAll('html, body, .grid-container, .main-content, .mobile-project-feed').forEach(el => {
                el.style.backgroundColor = randomColor;
            });

            createMobileNavButtons();
        }

        projects.forEach((project, idx) => {
            const section = document.createElement('article');
            section.className = 'mobile-project';
            section.id = `project-${idx + 1}`;
            section.dataset.projectIdx = idx;

            // [요청 1] 기존의 project.media[0]만 가져오던 방식에서 모든 이미지가 순서대로 노출되도록 변경
            if (project.media && project.media.length > 0) {
                project.media.forEach(mediaItem => {
                    const mediaWrap = document.createElement('div');
                    mediaWrap.className = 'mobile-project-media-wrap mobile-reveal';
                    mediaWrap.appendChild(createProjectMediaElement(mediaItem, 'mobile-project-media'));
                    section.appendChild(mediaWrap);
                });
            }

            const textWrap = document.createElement('div');
            textWrap.className = 'mobile-project-text mobile-reveal';

            const title = document.createElement('h2');
            title.className = 'mobile-project-title';
            title.textContent = project.title;

            const category = document.createElement('div');
            category.className = 'mobile-project-category';
            category.textContent = project.category;

            const year = document.createElement('div');
            year.className = 'mobile-project-year';
            year.textContent = project.year;

            const desc = document.createElement('div');
            desc.className = 'mobile-project-description';
            desc.innerHTML = project.desc || '';

            const keywordList = createKeywordList(project.keywords, idx);
            if (keywordList) desc.prepend(keywordList);

            textWrap.appendChild(title);
            textWrap.appendChild(category);
            textWrap.appendChild(year);
            textWrap.appendChild(desc);

            // 미디어 요소들이 순서대로 위에 쌓인 후, 텍스트 설명 정보가 하단에 위치하도록 정렬
            section.appendChild(textWrap);
            mobileProjectFeed.appendChild(section);
        });

        mobileProjectFeed.dataset.ready = 'true';
        initMobileRevealObserver();
    }

    // 모바일 화살표 내비게이션 기능 함수 (웹 버전 스타일 이미지 적용)
    function createMobileNavButtons() {
        // 중복 생성 방지
        if (document.querySelector('.mobile-nav-btn')) return;

        // 1. 이전 프로젝트 버튼 (arrow_1.png)
        const prevBtn = document.createElement('div');
        prevBtn.className = 'circular-button mobile-nav-btn prev';
        prevBtn.setAttribute('aria-label', 'Previous project');

        const prevImg = document.createElement('img');
        prevImg.className = 'arrow';
        prevImg.src = '/img/button_arrow/arrow_1.png';
        prevImg.alt = '';
        prevBtn.appendChild(prevImg);

        // 2. 다음 프로젝트 버튼 (arrow_2.png)
        const nextBtn = document.createElement('div');
        nextBtn.className = 'circular-button mobile-nav-btn next';
        nextBtn.setAttribute('aria-label', 'Next project');

        const nextImg = document.createElement('img');
        nextImg.className = 'arrow';
        nextImg.src = '/img/button_arrow/arrow_2.png';
        nextImg.alt = '';
        nextBtn.appendChild(nextImg);

        let currentIdx = 0;

        // 현재 스크롤 위치에서 가장 가까운 프로젝트 인덱스 구하기
        const updateCurrentIndex = () => {
            const mobileProjects = document.querySelectorAll('.mobile-project');
            let closestIdx = 0;
            let minDistance = Infinity;

            mobileProjects.forEach((proj, idx) => {
                const rect = proj.getBoundingClientRect();
                const distance = Math.abs(rect.top);
                if (distance < minDistance) {
                    minDistance = distance;
                    closestIdx = idx;
                }
            });
            currentIdx = closestIdx;
        };

        // 이전 버튼 클릭 이벤트
        prevBtn.addEventListener('click', () => {
            updateCurrentIndex();
            if (currentIdx > 0) {
                currentIdx--;
                const target = document.getElementById(`project-${currentIdx + 1}`);
                if (target) target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });

        // 다음 버튼 클릭 이벤트
        nextBtn.addEventListener('click', () => {
            updateCurrentIndex();
            const mobileProjects = document.querySelectorAll('.mobile-project');
            if (currentIdx < mobileProjects.length - 1) {
                currentIdx++;
                const target = document.getElementById(`project-${currentIdx + 1}`);
                if (target) target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });

        document.body.appendChild(prevBtn);
        document.body.appendChild(nextBtn);
    }

    function initMobileRevealObserver() {
        if (!mobileProjectFeed) return;

        if (mobileRevealObserver) {
            mobileRevealObserver.disconnect();
            mobileRevealObserver = null;
        }

        const revealItems = mobileProjectFeed.querySelectorAll('.mobile-reveal');
        if (!('IntersectionObserver' in window)) {
            revealItems.forEach((item) => item.classList.add('is-visible'));
            return;
        }

        mobileRevealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -8% 0px'
        });

        revealItems.forEach((item) => mobileRevealObserver.observe(item));
    }

    // --- 8. 그리드 레이아웃 ---
    function createGridLines() {
        if (!linesOverlay || !gridContainer || isMobile()) return;
        linesOverlay.innerHTML = '';
        const containerWidth = gridContainer.clientWidth;
        const containerHeight = gridContainer.clientHeight;
        const gutterWidthPx = containerWidth * GUTTER_WIDTH_RATIO;
        const columnWidthPx = (containerWidth - (gutterWidthPx * (COLUMN_COUNT + 1))) / COLUMN_COUNT;

        let currentWidth = 0;
        for (let i = 0; i <= COLUMN_COUNT; i++) {
            currentWidth += gutterWidthPx;
            if (i > 0) {
                const line = document.createElement('div');
                Object.assign(line.style, {
                    left: `${currentWidth - gutterWidthPx}px`,
                    width: `${LINE_THICKNESS}px`,
                    height: '100%',
                    backgroundColor: MAGENTA_COLOR,
                    position: 'absolute'
                });
                linesOverlay.appendChild(line);
            }
            if (i < COLUMN_COUNT) {
                currentWidth += columnWidthPx;
                const line = document.createElement('div');
                Object.assign(line.style, {
                    left: `${currentWidth - columnWidthPx}px`,
                    width: `${LINE_THICKNESS}px`,
                    height: '100%',
                    backgroundColor: MAGENTA_COLOR,
                    position: 'absolute'
                });
                linesOverlay.appendChild(line);
            }
        }

        let currentHeight = 0;
        ROW_HEIGHTS_RATIO.forEach((heightRatio, index) => {
            currentHeight += containerHeight * heightRatio;
            if (index < ROW_HEIGHTS_RATIO.length - 1) {
                const line = document.createElement('div');
                Object.assign(line.style, {
                    top: `${currentHeight}px`,
                    height: `${LINE_THICKNESS}px`,
                    width: '100%',
                    backgroundColor: MAGENTA_COLOR,
                    position: 'absolute'
                });
                linesOverlay.appendChild(line);
            }
        });
    }

    // --- 9. 프로젝트 배치 및 스크롤 감지 ---
    function layoutProjectContent() {
        if (isMobile() || !gridContainer || !imageTrack || !imgScrollWrapper) return;

        const containerWidth = gridContainer.clientWidth;
        const gutterWidthPx = containerWidth * GUTTER_WIDTH_RATIO;
        const columnWidthPx = (containerWidth - (gutterWidthPx * (COLUMN_COUNT + 1))) / COLUMN_COUNT;
        const threeColTotalWidth = (3 * columnWidthPx) + (2 * gutterWidthPx);

        document.documentElement.style.setProperty('--three-col-total-width', `${threeColTotalWidth}px`);

        document.querySelectorAll('.project-info-container').forEach((container) => {
            const col = container.classList.contains('col-1') ? 1 : (container.classList.contains('col-2') ? 2 : 3);
            container.style.left = `${(col - 1) * (columnWidthPx + gutterWidthPx) + gutterWidthPx}px`;
        });

        if (projectDescriptionContainer) {
            projectDescriptionContainer.style.left = `${(9 - 1) * (columnWidthPx + gutterWidthPx) + gutterWidthPx}px`;
            projectDescriptionContainer.style.width = `${threeColTotalWidth}px`;
        }

        imageTrack.style.paddingLeft = `${(3 * columnWidthPx) + (4 * gutterWidthPx)}px`;

        const projectImages = document.querySelectorAll('.project-image');
        projectImages.forEach((img) => {
            img.style.width = `${threeColTotalWidth}px`;
            img.style.marginRight = img.dataset.isLastInProject === 'true' ? `${threeColTotalWidth}px` : `${gutterWidthPx}px`;
        });

        imgScrollWrapper.onscroll = () => {
            const centerX = imgScrollWrapper.scrollLeft + (containerWidth * 0.4);
            let activeIdx = 0;
            projectImages.forEach((img) => {
                const rect = img.getBoundingClientRect();
                const containerRect = imgScrollWrapper.getBoundingClientRect();
                const relativeLeft = rect.left - containerRect.left + imgScrollWrapper.scrollLeft;
                if (relativeLeft < centerX) activeIdx = parseInt(img.dataset.projectIdx, 10);
            });
            if (activeIdx !== lastProjectIndex) {
                updateProjectText(activeIdx);
                lastProjectIndex = activeIdx;
            }
        };
    }

    // --- 10. 텍스트 업데이트 ---
    function updateProjectText(index) {
        const data = projects[index];
        if (!data) return;

        if (elTitle) elTitle.textContent = data.title;
        if (elCategory) elCategory.textContent = data.category;
        if (elYear) elYear.textContent = data.year;
        if (elDesc) elDesc.innerHTML = data.desc || '';

        if (elDesc) {
            const keywordList = createKeywordList(data.keywords, index);
            if (keywordList) elDesc.prepend(keywordList);
        }

        if (elCurrentNum) elCurrentNum.textContent = (index + 1).toString().padStart(2, '0');
        if (elTotalNum) elTotalNum.textContent = projects.length.toString().padStart(2, '0');

        const colors = ['#feccff', '#e1fffb', '#edffdc'];
        let newColor;
        do {
            newColor = colors[Math.floor(Math.random() * colors.length)];
        } while (newColor === lastRandomColor);
        if (elDesc) {
            elDesc.style.backgroundColor = newColor;
            lastRandomColor = newColor;
        }

        if (data.link) {
            linkSymbol.style.display = 'block';
            linkSymbol.setAttribute('data-message', data.linkMsg || 'View Link');
            linkSymbol.style.backgroundImage = `url('${data.icon || '/img/icon/heart.svg'}')`;
            linkSymbol.onclick = (e) => {
                e.stopPropagation();
                window.location.href = data.link;
            };
        } else {
            linkSymbol.style.display = 'none';
        }

        if (elTitle) {
            elTitle.classList.remove('title-flash');
            void elTitle.offsetWidth;
            elTitle.classList.add('title-flash');
        }

        document.querySelectorAll('.project-image').forEach((img) => {
            img.classList.toggle('focused', parseInt(img.dataset.projectIdx, 10) === index);
        });
    }

    // --- 11. 스크롤 함수 ---
    const scrollToProject = (index) => {
        if (isMobile()) {
            const target = document.querySelector(`.mobile-project[data-project-idx="${index}"]`);
            if (!target) return;
            lastProjectIndex = index;
            updateProjectText(index);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            return;
        }

        const wrappers = document.querySelectorAll('.project-wrapper');
        if (!wrappers[index] || !imgScrollWrapper) return;
        let offset = 0;
        for (let i = 0; i < index; i++) offset += wrappers[i].offsetWidth;
        imgScrollWrapper.scrollTo({
            left: offset,
            behavior: 'smooth'
        });
    };

    // --- 12. 메뉴 오버레이 생성 로직 ---
    function closeMenuOverlay() {
        if (menuOverlay) menuOverlay.style.display = 'none';
    }

    function createMenuOverlay() {
        if (!menuOverlay || !menuProjectList) return;

        menuProjectList.innerHTML = '';
        projects.forEach((proj, idx) => {
            const item = document.createElement('div');
            item.className = 'menu-item';
            item.tabIndex = 0;
            item.setAttribute('role', 'button');

            const title = document.createElement('div');
            title.className = 'm-title';
            title.textContent = proj.title;

            const category = document.createElement('div');
            category.className = 'm-category';
            category.textContent = proj.category;

            const year = document.createElement('div');
            year.className = 'm-year';
            year.textContent = proj.year.replace(/\*/g, '');

            item.appendChild(title);
            item.appendChild(category);
            item.appendChild(year);

            const goToProject = () => {
                scrollToProject(idx);
                closeMenuOverlay();
            };

            item.addEventListener('click', goToProject);
            item.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    goToProject();
                }
            });

            menuProjectList.appendChild(item);
        });

        menuOverlay.style.display = 'flex';
    }

    function initMenuOverlayEvents() {
        if (menuCloseBtn) menuCloseBtn.addEventListener('click', closeMenuOverlay);
        if (menuOverlay) {
            menuOverlay.addEventListener('click', (event) => {
                if (event.target === menuOverlay) closeMenuOverlay();
            });
        }
    }

    // --- 스티커 클릭 시 사라짐 (여러 개 지원) ---
    function initSticker() {
        document.querySelectorAll('.sticker').forEach((sticker) => {
            sticker.addEventListener('click', () => sticker.classList.add('is-removed'));
        });
    }

            // --- 스펙트럼 바 (전체 스크롤 길이에 비례) ---
    const spectrum = document.getElementById('spectrum');
    const spectrumThumb = spectrum ? spectrum.querySelector('.spectrum-thumb') : null;
    let spectrumDragging = false;

    function getMaxScroll() {
        if (!imgScrollWrapper) return 0;
        return Math.max(imgScrollWrapper.scrollWidth - imgScrollWrapper.clientWidth, 0);
    }

    function setSpectrumThumb(fraction) {
        if (spectrumThumb) spectrumThumb.style.left = `${fraction * 100}%`;
    }

    // 현재 스크롤 위치를 원의 위치에 반영
    function syncSpectrumToScroll() {
        if (!spectrum || spectrumDragging || isMobile()) return;
        const max = getMaxScroll();
        setSpectrumThumb(max > 0 ? imgScrollWrapper.scrollLeft / max : 0);
    }

    // 기울어진 바를 기준으로 마우스 위치를 0~1 비율로 변환
    function getSpectrumFraction(e) {
        const rect = spectrum.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const t = getComputedStyle(spectrum).transform;
        const m = t && t !== 'none' ? new DOMMatrixReadOnly(t) : new DOMMatrixReadOnly();
        const scale = Math.hypot(m.a, m.b) || 1;
        const along = (e.clientX - cx) * (m.a / scale) + (e.clientY - cy) * (m.b / scale);
        return Math.min(Math.max(along / spectrum.offsetWidth + 0.5, 0), 1);
    }

    // 원 위치와 같은 비율의 지점으로 화면 이동
    function moveSpectrum(e, smooth) {
        const fraction = getSpectrumFraction(e);
        setSpectrumThumb(fraction);
        imgScrollWrapper.scrollTo({
            left: fraction * getMaxScroll(),
            behavior: smooth ? 'smooth' : 'auto'
        });
    }

    function endSpectrumDrag() {
        if (!spectrumDragging) return;
        spectrumDragging = false;
        spectrum.classList.remove('is-dragging');
    }

    function initSpectrum() {
        if (!spectrum || !imgScrollWrapper) return;

        spectrum.addEventListener('pointerdown', (e) => {
            if (isMobile()) return;
            e.preventDefault();
            spectrumDragging = true;
            spectrum.classList.add('is-dragging');
            spectrum.setPointerCapture(e.pointerId);
            moveSpectrum(e, true);   // 클릭한 지점까지는 부드럽게 이동
        });

        spectrum.addEventListener('pointermove', (e) => {
            if (spectrumDragging) moveSpectrum(e, false);   // 끄는 동안은 즉시 따라감
        });

        spectrum.addEventListener('pointerup', endSpectrumDrag);
        spectrum.addEventListener('pointercancel', endSpectrumDrag);

        imgScrollWrapper.addEventListener('scroll', syncSpectrumToScroll);
        window.addEventListener('resize', () => requestAnimationFrame(syncSpectrumToScroll));
        syncSpectrumToScroll();
    }

    // --- 13. 버튼 이벤트 ---
    function initButtonEvents() {
        if (btnPrev) {
            btnPrev.onclick = () => {
                if (lastProjectIndex > 0) scrollToProject(lastProjectIndex - 1);
            };
        }
        if (btnNextArrow) {
            btnNextArrow.onclick = () => {
                if (lastProjectIndex < projects.length - 1) scrollToProject(lastProjectIndex + 1);
            };
        }
        if (btnNextMenu) {
            btnNextMenu.onclick = (e) => {
                e.stopPropagation();
                createMenuOverlay();
            };
        }
    }

    // --- 14. 원형 요소 배치 및 기타 ---
    function positionCircularElements() {
        if (!gridContainer || isMobile()) return;

        const r1H = gridContainer.clientHeight * ROW_HEIGHTS_RATIO[0];
        const mH = gridContainer.clientHeight * ROW_HEIGHTS_RATIO[2];
        const cW = gridContainer.clientWidth;
        const gW = cW * GUTTER_WIDTH_RATIO;
        const colW = (cW - (gW * (COLUMN_COUNT + 1))) / COLUMN_COUNT;
        const d = colW / 2;

        sloganContainers.forEach((container) => {
            const topPos = r1H - container.offsetTop;
            container.querySelectorAll('.circular-slogan-item').forEach((item, idx) => {
                item.textContent = item.dataset.word;
                Object.assign(item.style, {
                    width: `${d}px`,
                    height: `${d}px`,
                    top: `${topPos}px`,
                    left: `${idx * d}px`
                });
            });
        });

        document.querySelectorAll('.circular-button').forEach((btn) => {
            const col = parseInt(btn.dataset.col, 10);
            const left = ((col - 1) * (colW + gW)) + gW;
            Object.assign(btn.style, {
                width: `${d}px`,
                height: `${d}px`,
                top: `${mH - d}px`
            });
            if (btn.classList.contains('button-col-11-1') || btn.classList.contains('button-col-11-2')) {
                btn.style.left = `${left + colW - d}px`;
                if (btn.classList.contains('button-col-11-2')) btn.style.top = '0px';
            } else {
                btn.style.left = btn.classList.contains('button-col-6-2') ? `${left + colW - d}px` : `${left}px`;
            }
        });
    }

    const runLayout = () => {
        createMobileProjectFeed();
        if (isMobile()) return;
        createGridLines();
        positionCircularElements();
        layoutProjectContent();
    };

    initImages();
    createMobileProjectFeed();
    initButtonEvents();
    initMenuOverlayEvents();
    initSticker();
    initSpectrum();
    runLayout();
    updateProjectText(0);
    window.addEventListener('resize', runLayout);
});
