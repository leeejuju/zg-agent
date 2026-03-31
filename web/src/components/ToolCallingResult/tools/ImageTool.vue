<template>
  <BaseToolCall :tool-call="toolCall">
    <template #result="{ resultContent }">
      <div class="image-result" v-if="imageUrls.length">
        <img v-for="url in imageUrls" :key="url" :src="url" />
      </div>
      <div v-else class="image-result-empty">
        <pre>{{ stringifyData(parseData(resultContent)) }}</pre>
      </div>
    </template>
  </BaseToolCall>
</template>

<script setup>
import { computed } from 'vue'
import BaseToolCall from '../BaseToolCall.vue'

const props = defineProps({
  toolCall: {
    type: Object,
    required: true
  }
})

const parseData = (content) => {
  if (typeof content === 'string') {
    try {
      return JSON.parse(content)
    } catch (error) {
      return content
    }
  }
  return content
}

const pickImageUrls = (data) => {
  if (typeof data === 'string') {
    return data.startsWith('http') ? [data] : []
  }

  if (!data || typeof data !== 'object') {
    return []
  }

  const keys = [
    'res_image_url',
    'label_map_preview_url',
    'image_url',
    'url'
  ]

  const urls = keys
    .map((key) => data[key])
    .filter((value) => typeof value === 'string' && value.startsWith('http'))

  return [...new Set(urls)]
}

const stringifyData = (data) => {
  if (typeof data === 'object') {
    return JSON.stringify(data, null, 2)
  }
  return String(data ?? '')
}

const imageUrls = computed(() => pickImageUrls(parseData(props.toolCall.tool_call_result?.content)))
</script>

<style lang="less" scoped>
.image-result {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
  justify-content: center;
  align-items: center;
  padding: 8px;

  img {
    max-width: 100%;
    border-radius: 4px;
  }
}

.image-result-empty {
  padding: 12px;

  pre {
    margin: 0;
    white-space: pre-wrap;
    word-break: break-word;
  }
}
</style>
