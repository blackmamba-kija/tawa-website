<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use App\Models\Destination;
use App\Models\NewsEvent;
use App\Models\Announcement;
use App\Models\Publication;
use App\Models\BoardMember;
use App\Models\ManagementMember;
use App\Models\AboutPageContent;
use Illuminate\Support\Facades\File;

class ExportChatbotDataset extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'tawa:export-dataset';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Export all system knowledge (Database + Frontend JSON) into a single dataset for AI';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $this->info('Starting dataset export...');

        $dataset = [];
        $markdown = "# TAWA Chatbot Knowledge Dataset\n\n";

        // 1. Fetch Destinations
        $this->info('Fetching Destinations...');
        $destinations = Destination::where('is_active', true)->get();
        $dataset['destinations'] = [];
        $markdown .= "## DESTINATIONS\n\n";

        foreach ($destinations as $dest) {
            $destData = [
                'name' => $dest->name,
                'category' => $dest->category,
                'area' => $dest->area,
                'highlight' => $dest->highlight,
                'description' => $dest->description,
                'attractions' => $dest->attractions,
                'tours' => $dest->tours,
            ];
            $dataset['destinations'][] = $destData;
            
            $markdown .= "### " . $dest->name . " (" . ($dest->category ?? 'Reserve') . ")\n";
            $markdown .= "**Area**: " . $dest->area . "\n";
            $markdown .= "**Description**: " . $dest->description . "\n";
            $markdown .= "**Attractions**: " . (is_array($dest->attractions) ? implode(', ', $dest->attractions) : $dest->attractions) . "\n";
            $markdown .= "**Tours**: " . (is_array($dest->tours) ? implode(', ', $dest->tours) : $dest->tours) . "\n\n";
        }

        // 2. Fetch News
        $this->info('Fetching News...');
        $news = NewsEvent::where('is_published', true)->get();
        $dataset['news'] = [];
        $markdown .= "## NEWS AND EVENTS\n\n";

        foreach ($news as $n) {
            $dataset['news'][] = [
                'title' => $n->title,
                'content' => strip_tags($n->content),
                'date' => $n->event_date ?? $n->created_at,
            ];
            $markdown .= "### " . $n->title . "\n";
            $markdown .= strip_tags($n->content) . "\n\n";
        }

        // 3. Fetch Announcements
        $this->info('Fetching Announcements...');
        $announcements = Announcement::where('is_active', true)->get();
        $dataset['announcements'] = [];
        $markdown .= "## ANNOUNCEMENTS\n\n";

        foreach ($announcements as $a) {
            $dataset['announcements'][] = [
                'title' => $a->title,
                'content' => strip_tags($a->content),
            ];
            $markdown .= "### " . $a->title . "\n";
            $markdown .= strip_tags($a->content) . "\n\n";
        }

        // 4. Fetch Publications
        $this->info('Fetching Publications...');
        $publications = Publication::where('is_active', true)->get();
        $dataset['publications'] = [];
        $markdown .= "## PUBLICATIONS\n\n";

        foreach ($publications as $p) {
            $dataset['publications'][] = [
                'title' => $p->title,
                'category' => $p->category,
                'description' => strip_tags($p->description),
            ];
            $markdown .= "### " . $p->title . " (" . $p->category . ")\n";
            $markdown .= strip_tags($p->description) . "\n\n";
        }

        // 5. Fetch Board & Management
        $this->info('Fetching Leadership...');
        $dataset['leadership'] = [];
        $markdown .= "## LEADERSHIP (BOARD AND MANAGEMENT)\n\n";

        $board = BoardMember::all();
        $management = ManagementMember::all();

        foreach ($board as $b) {
            $dataset['leadership'][] = ['name' => $b->name, 'role' => $b->role, 'type' => 'Board Member'];
            $markdown .= "- " . $b->name . " - " . $b->role . " (Board Member)\n";
        }
        foreach ($management as $m) {
            $dataset['leadership'][] = ['name' => $m->name, 'role' => $m->role, 'type' => 'Management'];
            $markdown .= "- " . $m->name . " - " . $m->role . " (Management)\n";
        }
        $markdown .= "\n";

        // 6. Fetch Frontend Static JSON Knowledge
        $this->info('Merging Frontend Knowledge...');
        $frontendJsonPath = base_path('../frontend/src/data/chatbot-knowledge.json');
        
        if (File::exists($frontendJsonPath)) {
            $frontendData = json_decode(File::get($frontendJsonPath), true);
            $dataset['frontend_knowledge'] = $frontendData;
            
            $markdown .= "## GENERAL KNOWLEDGE (FEES, PERMITS, RULES)\n\n";
            if (isset($frontendData['tawa-info'])) {
                foreach ($frontendData['tawa-info'] as $key => $value) {
                    if (is_array($value)) {
                        $markdown .= "### " . strtoupper($key) . "\n";
                        $markdown .= json_encode($value, JSON_PRETTY_PRINT) . "\n\n";
                    } else {
                        $markdown .= "**" . strtoupper($key) . "**: " . $value . "\n\n";
                    }
                }
            }
        } else {
            $this->warn('Frontend chatbot-knowledge.json not found at: ' . $frontendJsonPath);
        }

        // 7. Save Files
        $jsonPath = storage_path('app/public/tawa_chatbot_dataset.json');
        $mdPath = storage_path('app/public/tawa_chatbot_dataset.md');

        File::put($jsonPath, json_encode($dataset, JSON_PRETTY_PRINT));
        File::put($mdPath, $markdown);

        $this->info('Dataset generated successfully!');
        $this->line('JSON: ' . $jsonPath);
        $this->line('Markdown: ' . $mdPath);
    }
}
