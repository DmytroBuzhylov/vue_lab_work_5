<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useBlogStore } from '../stores/blogStore';

const store = useBlogStore();
const router = useRouter();

const avatars = [
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Zizo',
  'https://api.dicebear.com/7.x/bottts/svg?seed=Robot',
  'https://api.dicebear.com/7.x/adventurer/svg?seed=Snuggles',
  'https://api.dicebear.com/7.x/adventurer/svg?seed=Midnight',
  'https://api.dicebear.com/7.x/micah/svg?seed=Callie',
  'https://api.dicebear.com/7.x/micah/svg?seed=Cookie',
];

const name = ref('');
const selectedAvatar = ref(avatars[0] || '');

const createAuthor = () => {
  if (!name.value.trim()) {
    alert('Пожалуйста, введите имя!');
    return;
  }

  const newAuthorId = store.addAuthor(name.value, selectedAvatar.value);
  router.push(`/author/${newAuthorId}`);
};
</script>

<template>
  <div class="min-h-[80vh] flex items-center justify-center">
    <div class="card bg-base-200 w-full max-w-2xl shadow-xl">
      <div class="card-body">
        <h2 class="card-title text-3xl justify-center mb-6">Создать профиль</h2>

        <div class="form-control w-full">
          <label class="label">
            <span class="label-text font-bold">Как вас зовут?</span>
          </label>
          <input
              type="text"
              v-model="name"
              placeholder="Введите имя автора..."
              class="input input-bordered input-primary w-full text-lg"
          />
        </div>

        <div class="form-control mt-6">
          <label class="label">
            <span class="label-text font-bold">Выберите аватар</span>
          </label>

          <div class="carousel carousel-center bg-base-300 rounded-box p-4 space-x-4 cursor-pointer">
            <div
                v-for="(avatar, index) in avatars"
                :key="index"
                class="carousel-item"
                @click="selectedAvatar = avatar"
            >
              <div
                  class="avatar transition-all duration-200 hover:scale-110"
                  :class="{ 'ring-4 ring-primary ring-offset-2': selectedAvatar === avatar }"
              >
                <div class="w-24 rounded-full bg-base-100">
                  <img :src="avatar" alt="Avatar Option" />
                </div>
              </div>
            </div>
          </div>
          <div class="label">
            <span class="label-text-alt text-base-content/60">Прокрутите, чтобы увидеть больше</span>
          </div>
        </div>

        <div class="card-actions justify-end mt-8">
          <button class="btn btn-primary btn-lg w-full" @click="createAuthor">
            Создать и войти
          </button>
        </div>
      </div>
    </div>
  </div>
</template>