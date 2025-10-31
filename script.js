let imgBox = document.getElementById("imgBox")
        let qrImage = document.getElementById("qrImage")
        let qrText = document.getElementById("qrText")


        function generateQr(){
            if(qrText.value.length > 0){
            qrImage.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + qrText.value;
            imgBox.classList.add("show-img");
        }else{
            qrText.classList.add('error');
            setTimeout(() => {
                qrText.classList.remove('error');
            }, 1000);

        }
         }
     
        // you can also use it

        // function generateQr() {
        //  qrImage.src = "";

        // if (qrText.value.length > 0) {
        //     qrImage.src = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=" + encodeURIComponent(qrText.value);
        //     imgBox.classList.add("show-img");
        // } else {
        //     qrText.classList.add('error');

        //     qrText.classList.remove('error'); 
        //     void qrText.offsetWidth; 
        //     qrText.classList.add('error'); 
        // }
        // }   



