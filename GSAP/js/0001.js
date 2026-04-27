
// 普通的to
gsap.to("#box1",{
    x:400
})

// 普通的from
gsap.from("#box2",{
    x:400
})

// 普通的fromTo
gsap.fromTo("#box3",{
    x:0,
    y:0
},{
    x:500,
    y:50
})

// 普通的set
gsap.set("#box4",{
    x:400,
    y:50
})