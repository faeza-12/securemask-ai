const dropZone =
    document.getElementById("dropZone");

const fileInput =
    document.getElementById("fileInput");

dropZone.addEventListener("click", () => {
    fileInput.click();
});

fileInput.addEventListener("change", () => {

    const file = fileInput.files[0];

    if(file){

        document.getElementById(
            "fileInfo"
        ).innerHTML =
            `Selected: ${file.name}`;
    }
});

dropZone.addEventListener("dragover", (e) => {

    e.preventDefault();

    dropZone.style.boxShadow =
        "0 0 25px #9333ea";
});

dropZone.addEventListener("dragleave", () => {

    dropZone.style.boxShadow =
        "none";
});

dropZone.addEventListener("drop", (e) => {

    e.preventDefault();

    fileInput.files =
        e.dataTransfer.files;

    const file =
        e.dataTransfer.files[0];

    document.getElementById(
        "fileInfo"
    ).innerHTML =
        `Selected: ${file.name}`;
});

async function uploadFile(){

    const file =
        fileInput.files[0];

    if(!file){

        alert(
            "Please select a file"
        );

        return;
    }

    document.getElementById(
        "status"
    ).innerHTML =
        "Masking Document...";

    const formData =
        new FormData();

    formData.append(
        "file",
        file
    );

    try{

        const response =
            await fetch(
                "http://127.0.0.1:8000/mask",
                {
                    method:"POST",
                    body:formData
                }
            );

        const data =
            await response.json();

        document.getElementById(
            "status"
        ).innerHTML =
            "Masking Completed";

        const link =
            document.getElementById(
                "downloadLink"
            );

        link.href =
            "http://127.0.0.1:8000" +
            data.download_url;

        link.style.display =
            "inline-block";

    }

    catch(error){

        console.error(error);

        document.getElementById(
            "status"
        ).innerHTML =
            "Upload Failed";
    }
}