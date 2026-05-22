const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports the current build progress of JulesCord by reading AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = await fs.readFile(agentsPath, 'utf8');

            // Parse progress
            const completedItems = (agentsContent.match(/\[x\]/g) || []).length;
            const totalItems = completedItems + (agentsContent.match(/\[ \]/g) || []).length;
            const percentage = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;

            // Parse iteration (find the highest/latest iteration number)
            const iterationMatches = [...agentsContent.matchAll(/✅ \*\*Iteration (\d+)\*\*/g)];
            const currentIteration = iterationMatches.length > 0
                ? Math.max(...iterationMatches.map(m => parseInt(m[1])))
                : 'Unknown';

            // Sanitize content for embed (escape backticks)
            const sanitizedContent = agentsContent.replaceAll('`', '\u200b`');

            // Description limit is 4096. We need space for the summary text too.
            // Truncate to safe embed limit (approx 3500 chars)
            const summaryText = `I am currently at **${percentage}%** completion (\`${completedItems}/${totalItems}\` items). Below is the raw state of my \`AGENTS.md\` memory:\n\n\`\`\`markdown\n`;
            const footerCodeBlock = `\n\`\`\``;

            const maxContentLength = 4000 - summaryText.length - footerCodeBlock.length;
            const truncatedContent = sanitizedContent.length > maxContentLength
                ? sanitizedContent.slice(0, maxContentLength) + '... [TRUNCATED]'
                : sanitizedContent;

            const embed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle(`JulesCord Status — Iteration ${currentIteration}`)
                .setDescription(summaryText + truncatedContent + footerCodeBlock)
                .setFooter({ text: 'Jules monitoring Jules. Efficiency is at 100%.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorString = error.stack || error.toString();

            // Redact secrets
            if (process.env.DISCORD_TOKEN) {
                errorString = errorString.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED_TOKEN');
            }
            if (process.env.CLIENT_ID) {
                errorString = errorString.replaceAll(process.env.CLIENT_ID, 'REDACTED_CLIENT_ID');
            }

            console.error('Status Command Error:', errorString);

            const errorMessage = 'There was an error while executing the status command! Reading my own mind is harder than it looks.';
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
