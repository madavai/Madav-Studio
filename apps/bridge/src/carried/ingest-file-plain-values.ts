// What was cut out of the old ingest.js, and where each name comes from now: how any file is read, and how this browser keeps what a person has.
import { browserStore } from '@madav-studio/ground-keeping';
import { fileReader } from '@madav-studio/ground-reading';
import { recordNewerFile } from '@madav-studio/ground-values';

export const names = { cutIngestFilePlainValues: { fileReader, browserStore, recordNewerFile } };
