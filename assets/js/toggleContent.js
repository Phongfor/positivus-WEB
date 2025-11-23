const items = document.querySelectorAll('.work_item');

const listCard = document.querySelector('.list-card');
const cards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.btn-pre');
const nextBtn = document.querySelector('.btn-next');

const questions = document.querySelectorAll('.question_item')


items.forEach(item => {
  const btn = item.querySelector('.plus-icon');
  const content = item.querySelector('.work_desc');

  btn.addEventListener('click', () => {
    btn.classList.toggle('active');
    content.classList.toggle('open');
    item.classList.toggle('active');
  });
});

questions.forEach(question => {
  const btn = question.querySelector('.plus-icon-question');
  const content = question.querySelector('.question_desc');

  btn.addEventListener('click', () =>{
    btn.classList.toggle('active');
    content.classList.toggle('open');
    question.classList.toggle('active');
  })

})

dots.forEach(dot => {
    dot.addEventListener('click', () => {
        document.querySelector('.dot.active')?.classList.remove('active');
        dot.classList.add('active');
    });
});

let index = 0;
const handleChangeSlide = () => {
   let width = cards[0].offsetWidth;     
    index++;

    if (index >= cards.length) {
        index = 0;
    }

    listCard.style.transform = `translateX(${-width * index}px)`;
    document.querySelector('.dot.active')?.classList.remove('active');
    dots[index].classList.add('active');
}

const handleEventChangSlide = setInterval(() => {
   handleChangeSlide()
}, 5000);

nextBtn.addEventListener('click', () =>{
  clearInterval(handleChangeSlide)
  handleChangeSlide()
  handleChangeSlide = setInterval(handleChangeSlide,5000)
})

prevBtn.addEventListener('click', () =>{
  clearInterval(handleChangeSlide)
  let width = cards[0].offsetWidth;     
    index--;

    if (index <= 0) {
        index = cards.length - 1;
    }

    listCard.style.transform = `translateX(${-width * index}px)`;
    handleChangeSlide = setInterval(handleChangeSlide,5000)
})



