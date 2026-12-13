/*
 * Copyright The OpenTelemetry Authors
 * SPDX-License-Identifier: Apache-2.0
 */

import { Span } from '@opentelemetry/api';
import { InstrumentationConfig } from '@opentelemetry/instrumentation';

export type LogHookFunction = (
  span: Span,
  record: Record<string, any>,
  level?: number // Available in pino >= 7.9.0
) => void;

export interface PinoInstrumentationConfig extends InstrumentationConfig {
  /**
   * Whether to disable the automatic sending of log records to the
   * OpenTelemetry Logs SDK.
   * @default false
   */
  disableLogSending?: boolean;

  /**
   * Whether to disable the injection trace-context fields, and possibly other
   * fields from `logHook()`, into log records for log correlation.
   * @default false
   */
  disableLogCorrelation?: boolean;

  /**
   * A function that allows injecting additional fields in log records. It is
   * called, as `logHook(span, record)`, for each log record emitted in a valid
   * span context. It requires `disableLogCorrelation` to be false.
   */
  logHook?: LogHookFunction;

  /**
   * Configure the names of field injected into logs when there is span context
   * available.
   */
  logKeys?: {
    traceId: string;
    spanId: string;
    traceFlags: string;
  };

  /**
   * Whether to inject `traceFlags` as a boolean rather than the two-character
   * hex string used for log correlation.
   *
   * `true` means the span is sampled. This suits log backends that store a
   * native boolean and would otherwise have to parse `"00"`/`"01"`.
   *
   * @default false
   */
  traceFlagsAsBoolean?: boolean;
}
