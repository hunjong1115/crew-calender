const fileInput = document.getElementById('fileInput');
const fileNameBox = document.getElementById('fileName');

fileInput.addEventListener('change', function(event) {
    const files = event.target.files;
    if(files.length === 0){
        fileNameBox.textContent = "선택된 파일 없음";
    }else{
        fileNameBox.textContent = Array.from(files).map(file => file.name);
    }
})