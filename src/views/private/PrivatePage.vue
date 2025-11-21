<template>
  <div>
    <NavBar :open="sidebarOpen" @toggle="sidebarOpen = !sidebarOpen" />

    <!-- <SideBar :open="sidebarOpen" @click="sidebarOpen = false" /> -->
    <SideBar
      :open="sidebarOpen"
      @closeSidebar="sidebarOpen = false"
      class="z-50"
    />

    <div
      class="ml-0 p-5 transition-[width] duration-300"
      :class="{ shifted: sidebarOpen }"
    >
      <!-- MOBILE OVERLAY -->
      <div
        @click="sidebarOpen = false"
        v-if="sidebarOpen"
        class="fixed inset-0 bg-black opacity-20 z-40 md:hidden"
      ></div>
      <router-view></router-view>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from "vue";
import Swal from "sweetalert2";
import NavBar from "../../components/NavBar.vue";
import SideBar from "../../components/SideBar.vue";
defineOptions({
  name: "Private-Page",
  components: { NavBar, SideBar },
});

const sidebarOpen = ref(true);
const logoutTimer = ref(null);
// const inactivityLimit = ref(10 * 1000); // 10 seconds in milliseconds
const inactivityLimit = ref(60 * 60 * 1000); // 60 minutes in milliseconds
// const remainingSeconds = ref(10); // Countdown starts from 10 seconds
const remainingSeconds = ref(3600); // Countdown starts from 60 minutes
const countdownInterval = ref(null); // To hold the interval ID

// Function to reset the inactivity timer and countdown
const resetInactivityTimer = () => {
  if (logoutTimer.value) {
    clearTimeout(logoutTimer.value);
  }
  if (countdownInterval.value) {
    clearInterval(countdownInterval.value);
  }
  remainingSeconds.value = inactivityLimit.value / 1000; // Reset countdown
  startInactivityTimer();
  startCountdown();
};

// Function to start the inactivity timer
const startInactivityTimer = () => {
  logoutTimer.value = setTimeout(() => {
    logoutUser();
  }, inactivityLimit.value);
};

// Function to start the countdown timer
const startCountdown = () => {
  countdownInterval.value = setInterval(() => {
    if (remainingSeconds.value > 0) {
      remainingSeconds.value--;
    }
  }, 1000); // Update every second
};

// Function to log out the user
const logoutUser = () => {
  let timerInterval;
  Swal.fire({
    title: "Inactive !",
    // text: 'User will be logged out in 30 Seconds',
    html: "You will be logged out in <b></b> seconds.",
    timer: 20000,
    timerProgressBar: true,
    confirmButtonColor: "#a5dc86",
    confirmButtonText: "Keep Me Logged In",
    // showDenyButton: true,
    // showCloseButton: true,
    allowOutsideClick: false,
    allowEscapeKey: false,
    allowEnterKey: false,
    didOpen: () => {
      // Swal.showLoading()
      const b = Swal.getHtmlContainer().querySelector("b");
      timerInterval = setInterval(() => {
        b.textContent = parseInt(Swal.getTimerLeft() / 1000);
      }, 100);
    },
    willClose: () => {
      clearInterval(timerInterval);
    },
  }).then((result) => {
    /* Read more about handling dismissals below */
    if (result.dismiss === Swal.DismissReason.timer) {
      console.log("User has been logged out due to inactivity.");
      window.location.href = "/login";
      // router.push("/login");
      clearInterval(countdownInterval.value); // Stop the countdown when logged out
      localStorage.clear();
    } else if (result.isConfirmed) {
      resetInactivityTimer();
    }
  });
};

// Function to track user activity and reset the timer
const trackUserActivity = () => {
  window.addEventListener("mousemove", resetInactivityTimer);
  window.addEventListener("keydown", resetInactivityTimer);
  window.addEventListener("click", resetInactivityTimer);
};

onMounted(() => {
  // Start tracking user activity when the component is mounted
  trackUserActivity();

  // Start the inactivity timer and countdown
  startInactivityTimer();
  startCountdown();
});

onBeforeUnmount(() => {
  // Remove the event listeners and intervals when the component is destroyed
  window.removeEventListener("mousemove", resetInactivityTimer);
  window.removeEventListener("keydown", resetInactivityTimer);
  window.removeEventListener("click", resetInactivityTimer);
  clearInterval(countdownInterval.value);
});
</script>

<style>
/* Content shifts depending on sidebar state */
@media only screen and (min-width: 720px) {
  .shifted {
    margin-left: 220px;
  }
}

/* Customized Scrollbar */
::-webkit-scrollbar {
  width: 5px;
  height: 5px;
}

::-webkit-scrollbar-button {
  width: 0px;
  height: 0px;
}

::-webkit-scrollbar-thumb {
  background: #09518c;
  border: 0px none #09518c;
  border-radius: 0px;
}

::-webkit-scrollbar-thumb:hover {
  background: #09518c;
}

::-webkit-scrollbar-thumb:active {
  background: #09518c;
}

::-webkit-scrollbar-track {
  background: #f4f6f9;
  border: 0px none #f4f6f9;
  border-radius: 0px;
}

::-webkit-scrollbar-track:hover {
  background: #f4f6f9;
}

::-webkit-scrollbar-track:active {
  background: #f4f6f9;
}

::-webkit-scrollbar-corner {
  background: transparent;
}
</style>