type Locale = 'zh-CN' | 'en';

export interface Entry {
  name: string;
  description: string;
  status?: string;
  links?: { label: string; url: string }[];
}

export const entries: Record<Locale, Entry[]> = {
  'zh-CN': [
    {
      "name": "Steam Workshop Uploader",
      "description": "桌面发布工具，可读取 RimWorld 和 Bannerlord 的模组元数据，并在 Steam 创意工坊发布或更新模组。",
      "status": "可下载",
      "links": [
        {
          "label": "下载安装包",
          "url": "https://github.com/ledshic/steam-workshop-uploader/releases/latest"
        },
        {
          "label": "源码",
          "url": "https://github.com/ledshic/steam-workshop-uploader"
        }
      ]
    },
    {
      "name": "EasyRim",
      "description": "RimWorld 模组，强化殖民者、加快生产，并改善世界地图上的移动效率。",
      "status": "开发版",
      "links": [
        {
          "label": "下载开发版",
          "url": "https://github.com/ledshic/easyrim/releases/latest"
        },
        {
          "label": "源码",
          "url": "https://github.com/ledshic/easyrim"
        }
      ]
    }
  ],
  en: [
    {
      "name": "Steam Workshop Uploader",
      "description": "A desktop tool that reads RimWorld and Bannerlord mod metadata and publishes or updates mods on Steam Workshop.",
      "status": "Available",
      "links": [
        {
          "label": "Download installers",
          "url": "https://github.com/ledshic/steam-workshop-uploader/releases/latest"
        },
        {
          "label": "Source",
          "url": "https://github.com/ledshic/steam-workshop-uploader"
        }
      ]
    },
    {
      "name": "EasyRim",
      "description": "A RimWorld mod that strengthens colonists, speeds up production, and improves world-map travel.",
      "status": "Development build",
      "links": [
        {
          "label": "Download development build",
          "url": "https://github.com/ledshic/easyrim/releases/latest"
        },
        {
          "label": "Source",
          "url": "https://github.com/ledshic/easyrim"
        }
      ]
    }
  ],
};
