import styles from "./Loading.module.css"

function Loading(){
    return(
        <div className={styles.loader_container}>
            <img className={styles.loader} src="https://media.istockphoto.com/id/1335247217/pt/vetorial/loading-icon-vector-illustration.jpg?s=612x612&w=0&k=20&c=9TMsDn9mlHkBoWsLRCGsDcQKVuzewZiDl1q_g6UtqyE=" alt="Loading"/>
        </div>
    )
}
export default Loading