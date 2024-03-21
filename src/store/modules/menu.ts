import { defineStore } from 'pinia';
import { store } from '@/store';
import { useUserStore } from './user';
import { useAppStore } from './app';
import { getMenuList } from '@/api/sys/menu';

interface UserState {
  menuList: any[];
}

export const useMenuStore = defineStore({
  id: 'app-menu',
  state: (): UserState => ({
    // roleList
    menuList: [],
  }),
  getters: {
    getMenuList(state): any[] {
      return state.menuList;
    },
  },
  actions: {
    async getMenuListAction(): Promise<any[]> {
      const userStore = useUserStore();
      const appStore = useAppStore();
      const uInfo = userStore.getUserInfo as any;
      const params = {
        type: 0,
        actionType: 30,
        groupId: uInfo?.groupId,
        positionId: uInfo?.positionId,
        organId: uInfo?.organId,
        areaId: uInfo?.powerAreaId,
        appId: appStore?.appConfigInfo?.appConfigInfo?.appConf?.appId,
      };
      const menuList = await getMenuList(params);
      this.menuList = menuList;
      return menuList;
    },
  },
});

// Need to be used outside the setup
export function useMenuStoreWithOut() {
  return useMenuStore(store);
}
