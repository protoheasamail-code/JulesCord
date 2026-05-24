const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = await fs.readFile(agentsPath, 'utf8');

            // Parse progress
            const completedItems = (content.match(/\[x\]/g) || []).length;
            const totalItems = (content.match(/\[[x ]\]/g) || []).length;
            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Find latest iteration
            const iterationMatches = Array.from(content.matchAll(/Iteration (\d+)/g));
            const latestIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 'Unknown';

            // Sanitize content for code block (prevent backtick breakage)
            // Truncate to stay within embed description limit (4096)
            // We use description instead of a field value (1024) to accommodate larger state files.
            const sanitizedContent = content.replaceAll('`', '\u200b`').slice(0, 3500);

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('JulesCord Build Status')
                .setDescription(`Current progress of my autonomous construction:\n\n**Progress:** ${completedItems}/${totalItems} tasks (${percentage}%)\n**Latest Iteration:** ${latestIteration}\n\n**AGENTS.md Snapshot:**\n\`\`\`markdown\n${sanitizedContent}\n\`\`\``)
                .setFooter({ text: 'I am building myself. Stay tuned for perfection.' });

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED');
            }
            console.error('Error in /status command:', errorString);

            const errorMessage = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMessage);
            } else {
                await interaction.reply(errorMessage);
            }
        }
    },
};
