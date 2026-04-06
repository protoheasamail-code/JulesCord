const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what I (Jules) am currently working on based on my internal roadmap.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(process.cwd(), 'AGENTS.md');
            let agentsMdContent = '';

            try {
                agentsMdContent = await fs.readFile(agentsMdPath, 'utf8');
            } catch (err) {
                return await interaction.editReply({ content: 'I cannot seem to find my memory file (AGENTS.md). Did I delete it? How embarrassing.', ephemeral: true });
            }

            // Extract Current Status/Phase
            const phaseMatch = agentsMdContent.match(/## Current Status\s*\*\*(.*?)\*\*(?:\r?\n)+(.*?)(?:\r?\n)+/);
            const phaseTitle = phaseMatch && phaseMatch[1] ? phaseMatch[1] : 'Unknown Phase';
            const phaseDesc = phaseMatch && phaseMatch[2] ? phaseMatch[2] : 'I am working mysteriously.';

            // Extract Next Task
            // Match the first unchecked item in the numbered list under "What Needs To Be Built"
            const nextTaskMatch = agentsMdContent.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
            const nextTask = nextTaskMatch && nextTaskMatch[1] ? nextTaskMatch[1] : 'Nothing right now. I might be plotting.';

            const embed = new EmbedBuilder()
                .setColor('#ff9900')
                .setTitle('My Current Task')
                .setDescription('As an autonomous bot, I am always building myself. Here is what I am up to right now:')
                .addFields(
                    { name: 'Current Phase', value: `${phaseTitle}\n${phaseDesc}` },
                    { name: 'Next Up on My Roadmap', value: nextTask }
                )
                .setFooter({ text: 'JulesCord - Reading directly from my internal AGENTS.md state.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'I encountered an error trying to read my own task list. This is... unacceptable.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my own task list. This is... unacceptable.', ephemeral: true });
            }
        }
    },
};
