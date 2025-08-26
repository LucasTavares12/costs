import styles from './Project.module.css'

import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Loading from '../Layout/Loading'
import Container from '../Layout/Container'
import Message from '../Layout/Message'
import ProjectForm from '../Project/ProjectForm'

function Project(){
    const {id} = useParams()
    const [project, setProject] = useState([])
    const [showProjectForm, setShowProjectForm] =  useState(false)
    const [showServiceForm, setShowServiceForm] =  useState(false)
    const [message, setMessage] = useState()
    const [type, setType] = useState()

    useEffect(() => {
        setTimeout(() => {
        fetch(`http://localhost:5000/projects/${id}`, {
            method:"GET",
            headers: {
                'Content-Type' : 'application/json',
            },
        })
        .then((resp) => resp.json())
        .then((data) => {
            setProject(data)
        })
        .catch((err) => console.log(err))
        }, 1000);

    }, [id])

    function toggleProjectForm(){
        setShowProjectForm(!showProjectForm)
    }
    
    function toggleServiceForm(){
        setShowServiceForm(!showServiceForm)
    }

    function editPost(project){
        setMessage('')

        if (project.budget < project.cost){
             setMessage('O orçamento não pode ser menor que o custo do projeto')
             setType("error")
             return false 
        }

        fetch(`http://localhost:5000/projects/${project.id}`, {
            method : "PATCH",
            headers : {
                'Content-Type' : 'application/json',
            },
            body: JSON.stringify(project),
        })
        .then((resp) => resp.json())
        .then((data) => {

            setProject(data)
            setShowProjectForm(false)
            
            setMessage('Projeto Atualizado')
            setType("success")
        })
        .catch((err) => console.log(err))
    }

    return <>{project.name ? (
        <div className={styles.project_details}>
            <Container customClass = "column">
                {message && <Message type={type} msg={message}/>}
                <div className={styles.details_container}>
                    <h1>Projeto: {project.name}</h1>
                    <buttom className={styles.btn} onClick = {toggleProjectForm}>
                        {!showProjectForm ? 'Editar Projeto' : 'Fechar'}
                    </buttom>
                    {!showProjectForm ? (
                        <div className={styles.project_info}>
                            <p>
                                <span>Categoria:</span> {project.category.name}
                            </p>
                            <p>
                                <span>Total de Orçamento</span> R${project.budget}
                            </p>
                            <p>
                                <span>Total Ultilizado</span> R${project.cost}
                            </p>
                        </div>
                    ): (
                        <div className={styles.project_info}>
                           <ProjectForm
                           handleSubmit = {editPost}
                           btnText = 'Concluir Edição'
                           projectData = {project}
                           />
                        </div>
                    )}
                 </div>
                 <div className={styles.service_form_container}>
                        <h2>Adicione um serviço:</h2>
                        <buttom className={styles.btn} onClick = {toggleServiceForm}>
                        {!showServiceForm ? 'Adicionar serviço' : 'Fechar'}
                    </buttom>
                    <div className={styles.project_info}>
                        {showServiceForm && <div>Formulário do serviço</div>}
                    </div>
                 </div>
                 <h2>Serviçoes</h2>
                 <Container customClass='start'>
                    <p>Itens do serviço</p>
                 </Container>
            </Container>
        </div>   
    
    ) : (<Loading/>

       )}
       </>
    }

export default Project