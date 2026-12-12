<?php

namespace App\Console\Commands;

use App\Models\Submission;
use Illuminate\Console\Command;
use Illuminate\Support\Carbon;

class ImportLeads extends Command
{
    protected $signature = 'hive:import-leads {path : Path to the legacy leads.jsonl}';

    protected $description = 'Import legacy leads.jsonl lines as submissions (idempotent)';

    public function handle(): int
    {
        $path = $this->argument('path');
        if (! is_file($path) || ! is_readable($path)) {
            $this->error("Cannot read {$path}");

            return self::FAILURE;
        }

        $imported = $skipped = 0;
        $h = fopen($path, 'r');
        while (($raw = fgets($h)) !== false) {
            $line = trim($raw);
            if ($line === '') {
                continue;
            }

            $row = json_decode($line, true);
            $form = is_array($row) ? ($row['form'] ?? null) : null;
            if (! is_string($form) || $form === '') {
                $skipped++;

                continue;
            }

            $hash = hash('sha256', $line);
            if (Submission::where('import_hash', $hash)->exists()) {
                $skipped++;

                continue;
            }

            $at = null;
            try {
                $at = isset($row['at']) ? Carbon::parse($row['at']) : null;
            } catch (\Throwable) {
            }
            $page = is_string($row['page'] ?? null) && $row['page'] !== '' ? mb_substr($row['page'], 0, 200) : null;
            $data = array_diff_key($row, array_flip(['form', 'at', 'page']));

            $s = new Submission([
                'form_key' => mb_substr($form, 0, 60),
                'data' => $data,
                'status' => 'new',
                'page' => $page,
                'form_version' => null,
                'ip_hash' => null,
                'import_hash' => $hash,
            ]);
            if ($at) {
                $s->created_at = $at;
                $s->updated_at = $at;
            }
            $s->save();
            $imported++;
        }
        fclose($h);

        $this->line("Imported {$imported}, skipped {$skipped}");

        return self::SUCCESS;
    }
}
