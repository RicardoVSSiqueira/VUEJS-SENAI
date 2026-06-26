const app = new Vue({
            el: "#app",
            data: {
                message: "Olá Vue.js"
            },
            //metodos - funcoes
            methods: {
               chamar(){
                    this.message = "mensagem atualizada"
               }
               ,
               destruir(){
                this.$destroy(); 
               }
            },
            beforeCreate(){
                console.log("os dados ainda estao disponiveis")
            },
            created(){
                console.log("os dados já foram inicializados")
            },
            beforeMount(){
                console.log("componente prestes a ser montado no DOM")
            },
            mounted(){
                console.log("componente montado")
            },
            beforeUpdate(){
                console.log("Dados alterado, preste a atualizar o DOM")
            },
            filters:{
               
            },
            //calcula algo
            computed: {
                
            },
            //muda o estado =
            watch: {
                
            }
        })