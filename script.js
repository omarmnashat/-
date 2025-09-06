// هذا الكود يجعل التمرير سلسًا عند النقر على روابط شريط التنقل
// وهو بديل أفضل من الاعتماد على CSS فقط لأنه مدعوم بشكل أوسع

document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        // منع السلوك الافتراضي للرابط (القفز المباشر)
        e.preventDefault();

        // الحصول على القسم المستهدف من خاصية href
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        // التمرير السلس إلى العنصر المستهدف
        targetElement.scrollIntoView({ behavior: 'smooth' });
    });
});