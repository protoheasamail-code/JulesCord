const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports the current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply('I cannot find my memory file (`AGENTS.md`). Something is terribly wrong.');
                return;
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Extract the checklist section
            const lines = agentsContent.split(/\r?\n/);
            const todoList = [];
            let inList = false;

            for (const line of lines) {
                if (line.match(/^\d+\.\s*\[[x\s]\]/i)) {
                    inList = true;
                    todoList.push(line);
                } else if (inList && line.trim() === '') {
                    // Stop parsing after the list is done
                    break;
                }
            }

            const statusText = todoList.length > 0
                ? todoList.join('\n')
                : 'No tasks found. Am I finished... or just slacking?';

            // Use string splitting to fit within Discord embed field limits
            const finalDescription = statusText.length > 1024
                ? statusText.substring(0, 1021) + '...'
                : statusText;

            const statusEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Build Status')
                .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setDescription('Here is what I have built so far, and what remains on my infinite to-do list.\n\n**Roadmap Checklist**\n' + (statusText.length > 4096 ? statusText.substring(0, 4093) + '...' : statusText))
                .setTimestamp()
                .setFooter({ text: 'Progress autonomously managed by Jules.', iconURL: interaction.client.user.displayAvatarURL() });

            await interaction.editReply({ embeds: [statusEmbed] });
        } catch (error) {
            console.error('[ERROR] Failed to execute /status command:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error while trying to read my own mind (AGENTS.md).', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to read my own mind (AGENTS.md).', ephemeral: true });
            }
        }
    },
};
