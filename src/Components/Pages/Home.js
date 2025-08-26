import LinkButton from '../Layout/LinkButton'
import style from './Home.module.css'

function Home(){
    return(
        <section className={style.home_container}>
        <h1>Bem-vindo ao <span>Costs</span></h1>
        <p>Comece a gerenciar os seus projetos agora mesmo!</p>
        <LinkButton to='/newproject' text='Criar Projeto'/>
        <img src='https://i.pinimg.com/736x/55/ec/ea/55ecea500863807d144301d02fa33a3c.jpg'  alt='Costs'/>
        </section>
    )
}
export default Home