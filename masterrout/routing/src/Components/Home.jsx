import { Link, Outlet } from "react-router-dom"


function Home() {
    return (
        <>

            <h1>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Labore, ex.</h1>
            <p align="justify">Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero quibusdam, dicta assumenda est soluta neque iste illum sapiente, quidem similique voluptates vel, odio amet ipsa vitae nostrum labore unde ipsum! Veritatis assumenda consequatur qui voluptatem, culpa reiciendis quisquam temporibus laborum doloribus iste. Quia, dolore impedit soluta odit praesentium obcaecati a ex? Nostrum libero quibusdam accusamus ipsum, consequuntur repellendus aliquam omnis aut quidem cupiditate exercitationem sed voluptates tenetur odio ut architecto totam itaque dolorem ad consequatur iusto. Expedita sit molestias natus eum ipsa neque reiciendis accusantium, labore voluptate minima corrupti laboriosam dignissimos quos necessitatibus quam, quibusdam a soluta inventore autem odio qui architecto quae veniam. Quia quos laudantium esse cumque corporis hic ea pariatur velit quisquam quas exercitationem laboriosam, a qui et sed aliquam. Ab ex doloribus ipsam nihil. Magni eum et corrupti mollitia molestiae, consectetur amet nihil at, consequuntur voluptate enim esse! Dolorem, optio ipsum. Error placeat eveniet aut. Esse voluptates reprehenderit possimus quisquam natus eum atque molestias ad voluptatem culpa quas quibusdam quaerat ducimus modi, quam sunt sequi ex, illo praesentium deserunt! Deleniti, ex saepe ipsa id harum aspernatur minus in sunt esse corporis rem explicabo ab maxime mollitia aut cum debitis? Aliquid nemo porro commodi quisquam perferendis exercitationem repellat nihil. Beatae dolorum repellat aliquam illo accusantium. Exercitationem omnis fugiat reprehenderit atque quo voluptatibus id nisi corporis! Aliquam reprehenderit libero earum voluptates qui eaque et cumque quos dignissimos voluptatibus impedit iusto, laborum, in aperiam nobis! Aperiam provident tempora, voluptate beatae repellendus voluptatum sed nihil optio exercitationem, amet blanditiis neque?</p>
            <Link to="/page">Sub Page</Link>
            <Outlet></Outlet>



        </>
    )
}

export default Home