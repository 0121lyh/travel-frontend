import { createRouter, createWebHistory } from "vue-router";
import MapView from "../views/MapView.vue";
import TrafficView from "../views/TrafficView.vue";
import GuideView from "../views/GuideView.vue";
import FoodView from "../views/FoodView.vue";
import HotelView from "../views/HotelView.vue";
import PhotoView from "../views/PhotoView.vue";
import TodolistView from "../views/TodolistView.vue";
import TestMap from "../views/TestMap.vue";

const routes = [
  { path: "/map", component: MapView },
  { path: "/testmap", component: TestMap },
  { path: "/traffic", component: TrafficView },
  { path: "/guide", component: GuideView },
  { path: "/food", component: FoodView },
  { path: "/hotel", component: HotelView },
  { path: "/photo", component: PhotoView },
  { path: "/todolist", component: TodolistView },
  { path: "/", redirect: "/map" },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;