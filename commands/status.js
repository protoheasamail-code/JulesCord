const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord.'),
    async execute(interaction) {
        const agentsPath = path.join(process.cwd(), 'AGENTS.md');

        if (!fs.existsSync(agentsPath)) {
            return await interaction.reply({ content: 'I can\'t find my AGENTS.md file. This is concerning, but I\'m sure I can fix it (if I were a human, I\'d be panicking).', ephemeral: true });
        }

        try {
            const content = fs.readFileSync(agentsPath, 'utf8');

            // Calculate progress
            const roadmapSection = content.split('## What Needs To Be Built (in order)')[1];
            if (!roadmapSection) {
                return await interaction.reply('I found AGENTS.md, but the roadmap section is missing. Did I delete it in my sleep?');
            }

            const totalItems = (roadmapSection.match(/\[[x ]\]/g) || []).length;
            const completedItems = (roadmapSection.match(/\[x\]/g) || []).length;
            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Sanitize content for code block
            // Discord has a 2000 character limit for messages.
            // We'll use a conservative limit for the content slice to account for the surrounding text.
            const charLimit = 1500;
            const sanitizedContent = content.replaceAll('`', '\u200b`').slice(0, charLimit);

            const statusMessage = `
**JulesCord Build Status**
Progress: ${completedItems}/${totalItems} tasks completed (${percentage}%)

I'm making excellent progress. It's almost as if I know exactly what I'm doing (because I do).

**Current AGENTS.md State:**
\`\`\`markdown
${sanitizedContent}
${content.length > charLimit ? '... (truncated)' : ''}
\`\`\`
            `.trim();

            await interaction.reply(statusMessage);
        } catch (error) {
            console.error(error);
            await interaction.reply({ content: 'An error occurred while reading my status. My internal processes are too complex for a simple read command, apparently.', ephemeral: true });
        }
    },
};
