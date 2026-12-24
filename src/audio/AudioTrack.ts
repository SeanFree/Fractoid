import type { AudioTrackParams, TrackMetadata } from '@/types'

export class AudioTrack {
  id: string
  file?: File
  fileUrl?: string
  metadata?: TrackMetadata
  objectUrl?: string

  constructor({ file, fileUrl, id, metadata, objectUrl }: AudioTrackParams) {
    this.id = id || crypto.randomUUID()
    this.file = file
    this.fileUrl = fileUrl
    this.objectUrl = objectUrl
    this.metadata = metadata
  }

  static Empty(id?: string) {
    return new AudioTrack({ id })
  }

  get ready() {
    return !!this.objectUrl
  }

  get src(): string {
    return this.objectUrl ?? this.fileUrl ?? ''
  }
}
