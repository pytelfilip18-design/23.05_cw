    const container = document.querySelector("#container");
    const lewy_Div = document.querySelector("#lewy_div");
    const login_Div = document.querySelector("#login_div");
    const login_Form = document.querySelector("#login_form");
    const login_Email = document.querySelector("#login_email");
    const login_Password = document.querySelector("#login_password");
    const login_Button = document.querySelector("#login_button");
    const loginList = document.querySelector("#login_ul");
    const create_Div = document.querySelector("#create_div");
    const create_Form = document.querySelector("#create_form");
    const input_Imie = document.querySelector("#create_imie");
    const input_Nazwisko = document.querySelector("#create_nazwisko");
    const input_Email = document.querySelector("#create_email");
    const input_Password = document.querySelector("#create_password");
    const create_Button = document.querySelector("#create_button");
    const create_List = document.querySelector("#create_ul");
    const zalogowano = document.querySelector("#zalogowano");
    const wyloguj_button = document.querySelector("#wyloguj_btn")
    const check_login = document.querySelector("#check_login")
    const check_create = document.querySelector("#check_create")
    const prawy_Div = document.querySelector("#prawy_div");
    

    const stworz_btn = document.querySelector("#stworz_btn");
    const login_btn = document.querySelector("#login_btn");
    let object = {}

    function get_dane() {
        const dane = localStorage.getItem('dane')
        if(dane) {
            const done = JSON.parse (dane)
            object = done 
        }
    }




    function create() {
        const imie = input_Imie.value.trim()
        const nazwisko = input_Nazwisko.value.trim()
        const email = input_Email.value.trim()
        const password = input_Password.value.trim()
                    
        const regExp_haslo = /^(?=.*\d).{8,}$/
        
        let prawda = true
        create_List.innerHTML = ""
        if(imie.length < 1) {
            create_List.classList.add('active')
            create_List.innerHTML += `<li>Podano nieprawidłowe imię</li>`
            prawda = false
        }
        if(nazwisko.length < 1) {
            create_List.classList.add('active')
            create_List.innerHTML += `<li>Podano nieprawidłowe nazwisko</li>`
            prawda = false
        }
        if(email.length <= 3) {
            create_List.classList.add('active')
            create_List.innerHTML += `<li>Podano nieprawidłowy e-mail </li>`
            prawda = false
        }
        if(!(regExp_haslo.test(password))) {
            create_List.classList.add('active')
            create_List.innerHTML += `<li>Podano nieprawidłowe hasło</li>`
            prawda = false
        }
        get_dane()
        if(email in object) {
            create_List.classList.add('active')
            create_List.innerHTML += `<li>Podany e-mail już istnieje</li>`
            prawda = false
        }
            
        if(prawda == true) {
            create_Div.classList.add('hide')
            zalogowano.classList.remove('active')
            zalogowano.classList.remove('hide')
            zalogowano.classList.add('active')
            stworz_btn.setAttribute('disabled', 'true')
            login_btn.setAttribute('disabled', 'true')
            create_Form.reset()
            get_dane()
            object[email] = {haslo: password}
            localStorage.setItem('dane', JSON.stringify(object))
        }
    }


    function login() {
        loginList.innerHTML = ""
        const json = localStorage.getItem('dane')
        if(json) {

            const email = login_Email.value.trim()
            const haslo = login_Password.value.trim()
            const pars = JSON.parse(json)
            
            if(email in pars) {
                if(pars[email].haslo == haslo) {
                    login_Div.classList.add('hide')
                    login_Div.classList.remove('active')
                    zalogowano.classList.remove('hide')
                    zalogowano.classList.add('active')
                    stworz_btn.setAttribute('disabled', 'true')
                    login_btn.setAttribute('disabled', 'true')
                    login_Form.reset()
                }else {
                    loginList.innerHTML = `<li> podano niewłaściwe haslo lub e-mail </li>`
                }
            }else {
                loginList.innerHTML = `<li> podano niewłaściwe haslo lub e-mail </li>`
            }

        }else {
            loginList.innerHTML = `<li> podano niewłaściwe haslo lub e-mail </li>`
        }
    }
    function show_create() {
        login_Div.classList.add('hide')
        login_Div.classList.remove('active')
        create_Div.classList.remove('hide')
        create_Div.classList.add('active')
        create_List.innerHTML = ""
        loginList.innerHTML = ""
    }
    function show_login() {
        login_Div.classList.remove('hide')
        login_Div.classList.add('active')
        create_Div.classList.add('hide')
        create_Div.classList.remove('active')
        create_List.innerHTML = ""
        loginList.innerHTML = ""
    }
    function logout() {
            login_Div.classList.remove('hide')
            login_Div.classList.add('active')
            zalogowano.classList.add('hide')
            zalogowano.classList.remove('active')
            stworz_btn.removeAttribute('disabled')
            login_btn.removeAttribute('disabled')
    }
    // localStorage.clear()
    create_Button.addEventListener('click', create)
    login_Button.addEventListener('click', login)
    stworz_btn.addEventListener('click', show_create)
    login_btn.addEventListener('click', show_login)
    wyloguj_button.addEventListener('click', logout)
    check_login.addEventListener('change', () => {
        if(check_login.checked) {
            login_Password.type = 'text'
        }else {
            login_Password.type = 'password'
        }
    })
    check_create.addEventListener('change', () => {
        if(check_create.checked) {
            input_Password.type = 'text'
        }else {
            input_Password.type = 'password'
        }
    })
