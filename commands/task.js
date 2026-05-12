const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Describes what Jules is currently working on.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let content = '';
            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            } else {
                return interaction.editReply({ content: 'I cannot find my AGENTS.md memory file.' });
            }

            const lines = content.split('\n');
            let currentTask = "I am not sure what I'm working on right now. Probably resting on my laurels.";

            let inTodoList = false;
            for (const line of lines) {
                if (line.includes('What Needs To Be Built') || line.includes('FEATURE ROADMAP')) {
                    inTodoList = true;
                    continue;
                }

                if (inTodoList) {
                    if (line.startsWith('##')) break; // End of list section

                    if (line.includes('[ ]')) {
                        currentTask = line.replace(/^[0-9]+\.\s*\[ \]\s*/, '').trim();
                        break;
                    }
                }
            }

            let truncatedContent = currentTask;
            if (truncatedContent.length > 1800) {
                truncatedContent = truncatedContent.substring(0, 1800) + '... (truncated)';
            }

            const embed = new EmbedBuilder()
                .setColor('#00FF00')
                .setTitle('Current Task')
                .setDescription(`I am currently autonomously building:\n\n**${truncatedContent}**\n\nNaturally, it will be flawless.`)
                .setFooter({ text: 'Jules Autonomous Build System' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.stack || error.message || String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorMsg);
            await interaction.editReply({ content: 'An error occurred while fetching the current task.' });
        }
    },
};
