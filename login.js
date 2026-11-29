
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
    getAuth,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendPasswordResetEmail,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// FIREBASE CONFIG

const firebaseConfig = {
    apiKey: "AIzaSyDpEBzgC47qC2qhH0yqaQJCWTStzQYRs5I",
    authDomain: "friends-pet-shop.firebaseapp.com",
    projectId: "friends-pet-shop",
    storageBucket: "friends-pet-shop.firebasestorage.app",
    messagingSenderId: "541074160968",
    appId: "1:541074160968:web:52a272aba1d95d7022877d"
};

// INITIALIZE FIREBASE

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// HTML ELEMENTS

const authForm = document.getElementById("authForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const authButton = document.getElementById("authButton");
const switchMode = document.getElementById("switchMode");
const formTitle = document.getElementById("formTitle");
const message = document.getElementById("message");
const forgotPassword = document.getElementById("forgotPassword");

// LOGIN / SIGNUP MODE

let isSignup = false;

// CHECK EXISTING LOGIN

onAuthStateChanged(auth, (user) => {
    if (user) {
        window.location.replace("index.html");
    }
});

// SWITCH LOGIN AND SIGNUP

switchMode.addEventListener("click", (event) => {

    event.preventDefault();

    isSignup = !isSignup;

    message.textContent = "";
    passwordInput.value = "";

    forgotPassword.style.display = isSignup ? "none" : "inline";

    if (isSignup) {

        formTitle.textContent = "Create Account";
        authButton.textContent = "Sign Up";
        switchMode.textContent = "Login";

        document.querySelector(".switch-text").firstChild.textContent =
            "Already have an account? ";

    } else {

        formTitle.textContent = "Login";
        authButton.textContent = "Login";
        switchMode.textContent = "Sign Up";

        document.querySelector(".switch-text").firstChild.textContent =
            "Don't have an account? ";
    }
});

// FORGOT PASSWORD

forgotPassword.addEventListener("click", async (event) => {

    event.preventDefault();

    const email = emailInput.value.trim();

    message.textContent = "";

    if (!email) {
        message.style.color = "red";
        message.textContent = "Please Enter Your Email Address!";
        emailInput.focus();
        return;
    }

    forgotPassword.style.pointerEvents = "none";
    forgotPassword.textContent = "Sending...";

    try {

        await sendPasswordResetEmail(auth, email);

        message.style.color = "green";
        message.textContent =
            "Password Reset Link Sent! Check Your Email.";

    } catch (error) {

        message.style.color = "red";

        switch (error.code) {

            case "auth/invalid-email":
                message.textContent = "Enter a Valid Email Address!";
                break;

            case "auth/user-not-found":
                message.textContent = "Email Account Not Found!";
                break;

            case "auth/too-many-requests":
                message.textContent = "Too Many Attempts. Try Again Later!";
                break;

            default:
                message.textContent = "Unable to Send Reset Link!";
        }

    } finally {

        forgotPassword.style.pointerEvents = "auto";
        forgotPassword.textContent = "Forgot Password?";
    }
});

// LOGIN / SIGNUP SUBMIT

authForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    message.textContent = "";

    authButton.disabled = true;
    authButton.textContent = "Please wait...";

    try {

        if (isSignup) {

            await createUserWithEmailAndPassword(
                auth,
                email,
                password
            );

            message.style.color = "green";
            message.textContent = "Account Created Successfully!";

        } else {

            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            message.style.color = "green";
            message.textContent = "Login Successful!";

            window.location.replace("index.html");
        }

    } catch (error) {

        message.style.color = "red";

        switch (error.code) {

            case "auth/email-already-in-use":
                message.textContent = "This Email Already Exists!";
                break;

            case "auth/invalid-email":
                message.textContent = "Enter a Valid Email Address!";
                break;

            case "auth/weak-password":
                message.textContent = "Password Must Be At Least 6 Characters!";
                break;

            case "auth/invalid-credential":
                message.textContent = "Incorrect Email or Password!";
                break;

            case "auth/network-request-failed":
                message.textContent = "Check Your Internet Connection!";
                break;

            default:
                message.textContent = "Something Went Wrong!";
        }

    } finally {

        authButton.disabled = false;
        authButton.textContent = isSignup ? "Sign Up" : "Login";

    }

});
