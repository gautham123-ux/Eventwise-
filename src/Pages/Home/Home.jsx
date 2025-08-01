import { Nav } from '../../Components/Nav';
import './Home.css';

const Home = () => {
    return (
        <div className='container-fluid home pt-5'>
            <Nav />
            <div className="row mt-5 mt-5 m-auto" >
                <div className="col-4 py-5 m-0 pe-5 my-auto">
                    <h3 className='align-self-center'>Empowering Event Creators,<br /> Enriching Experiences</h3>
                    <h6 className=''>
                        Are you searching for activities in {sessionStorage.getItem('city')}?

                    </h6>
                </div>
                <div className="col-8">
                    <div className='m-5'>
                        <img src="https://via.placeholder.com/1080x480" className="" alt="sdjadjad" style={{ width: '100%' }} />

                    </div>

                </div>
            </div>

            {/* <div className="row col-4">
                <h6>
                    Whether you're a resident, a newcomer, or simply passing through, we've got plenty of fantastic suggestions and events for you.
                    From exploring different areas to discovering popular spots and our top recommendations, including free activities,
                    there's something for everyone. Are you prepared?</h6>
            </div> */}
        </div>
    )
}

export default Home;
