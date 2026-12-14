/*
 * @Author: Zhouqi
 * @Date: 2026-12-09 20:20:28
 * @LastEditors: Zhouqi
 * @LastEditTime: 2026-12-10 21:44:56
 */
import { createHash } from 'node:crypto';

export interface TopicAddress {
  messageId: string;
  chatId: string;
  threadId: string;
  rootId: string;
}

export function topicIdOf(message: TopicAddress): string {
  return message.threadId || message.rootId || message.messageId;
}

export function topicTaskId(message: TopicAddress): string {
  return createHash('sha256')
    .update(`${message.chatId}:${topicIdOf(message)}`)
    .digest('hex')
    .slice(0, 24);
}
