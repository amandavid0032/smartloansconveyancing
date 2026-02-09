import React, { useState, useEffect } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './Testimonials.css';

const Testimonials = () => {
    const testimonials = [
        {
            text: "Arvind and his team were very apt and professional. They were very keen to listen our requirements and catered to them very well. Definitely recommend.",
            author: "Hina Vadaliya",
            date: "6/16/2021"
        },
        {
            text: "Highly regard the way Arvind and his team drove the whole process and made it as smooth as possible. Thanks again for always being on top of things and making the journey so special for us😊. Look forward to working with you in the future.",
            author: "bharat wadhwa",
            date: "6/15/2021"
        },
        {
            text: "We have used their services for Conveyancing, the team is amazing, very friendly and responsive on time, got in detail updated onto each and every stage of the processing. It was pleasant experience. Strongly recommend. 😊",
            author: "Hiren Vadaliya",
            date: "6/15/2021"
        },
        {
            text: "Thank you Arvi, Uresha and team at SMART Loans & Conveyancing. Dedicated, caring and professional team. Always strive for best outcomes and this is my fourth transaction with them and all have been smooth from start to finish. Love the experience, support and timely suggestions.",
            author: "Rupesh Papneja",
            date: "6/04/2021"
        },
        {
            text: "Arvi and the team went above and beyond our expectations. They understood our unique set of circumstances and tried every option until they found the right product for us. Arvi give us peace of mind constantly communicating often even before the questions were raised... We moved 3 weeks ago and we can’t expressed how happy, thankful and grateful we are to Arvi and his team. Thank you 🙏",
            author: "Olga Cuesta",
            date: "5/10/2021"
        },
        {
            text: "This was my first house and the team made everything easy and smooth. many thanks to Arvind, Uresha and Laliy Great team to work with.",
            author: "wafa haydairi",
            date: "3/30/2021"
        },
        {
            text: "Arvi, Uresha and team are very prompt and helpful with addressing our queries and managing all the nitty gritties of the settlement process. I would definitely recommend them.",
            author: "Swayam Rath",
            date: "2/05/2021"
        },
        {
            text: "Smart loans and conveyancing services was recommended to me by my friend and I must say I have been highly satisfied by my experience. Arvind is very professional and highly efficient... I highly recommend using their services and would myself go with them whenever I happen to buy a property again.",
            author: "Murtuza Batterywala",
            date: "1/12/2021"
        },
        {
            text: "Smart loans and conveyancing services was recommended to me by my friend and I must say I have been highly satisfied by my experience... Flawless communication and prompt responses throughout the process. I had one of the quite complex scenarios for my loan application but Arvind managed to pull it off and made me a very happy man.",
            author: "Murtuza Batterywala",
            date: "12/31/2020"
        },
        {
            text: "The professionalism shown by Uresha from the team was nothing short of excellent. The follow ups were very prompt and I was kept in the loop on a very pro-active basis.",
            author: "Passoubady Lakshmanan",
            date: "12/21/2020"
        }
    ];

    const [currentIndex, setCurrentIndex] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(3);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth < 768) {
                setItemsPerPage(1);
            } else if (window.innerWidth < 1024) {
                setItemsPerPage(2);
            } else {
                setItemsPerPage(3);
            }
        };

        handleResize(); // Set initial value
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const nextReview = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    };

    const prevReview = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
    };

    const getVisibleTestimonials = () => {
        let items = [];
        for (let i = 0; i < itemsPerPage; i++) {
            const index = (currentIndex + i) % testimonials.length;
            items.push(testimonials[index]);
        }
        return items;
    };

    return (
        <section className="testimonials section-padding">
            <div className="container">
                <div className="testimonials-header">
                    <h2 className="section-title">What Our Clients Say</h2>
                    <div className="carousel-controls">
                        <button onClick={prevReview} className="carousel-btn prev-btn"><FaChevronLeft /></button>
                        <button onClick={nextReview} className="carousel-btn next-btn"><FaChevronRight /></button>
                    </div>
                </div>

                <div className="testimonial-carousel">
                    <div className="testimonial-viewport">
                        {getVisibleTestimonials().map((item, index) => (
                            <div key={index} className="testimonial-card active">
                                <div className="testimonial-content">
                                    <p className="testimonial-text">"{item.text}"</p>
                                    <div className="testimonial-footer">
                                        <p className="testimonial-author">- {item.author}</p>
                                        <span className="testimonial-date">{item.date}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="carousel-dots">
                    {testimonials.map((_, index) => (
                        <span
                            key={index}
                            className={`dot ${index === currentIndex ? 'active' : ''}`}
                            onClick={() => setCurrentIndex(index)}
                        ></span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
