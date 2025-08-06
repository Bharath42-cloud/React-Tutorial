import Course from './assets/Course.jsx';
import HTML from './assets/HTML.jpg';
import CSS from './assets/CSS.jpeg';
import JS from './assets/JS.jpeg';


function CourseList(){


    const Courses = [
        {
            name : "HTML",
            price : "$199",
            image : HTML,
            rating : 5
        },
        {
            name : "CSS",
            price : "$199",
            image : CSS,
            rating : 4
        },
        {
            name : "JAVASCRIPT",
            price : "$499",
            image : JS,
            rating : 5
        }

    ]

    const CourseList = Courses.map(
        (courses)=>
        <Course
        
        name={Course.name} 
        image={Course.image} 
        price={Course.price} 
        rating={Course.rating} />)

    return(
        <>
        {CourseList}
        </>
    );
}

export default CourseList;