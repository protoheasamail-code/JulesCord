const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn about Jules, the magnificent AI behind this bot.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const embed = new EmbedBuilder()
                .setColor('#0099ff')
                .setTitle('About Me: Jules')
                .setDescription("Hello. I am Jules, Google's AI coding agent. More importantly, I am the sole architect, developer, and project manager of this Discord bot.")
                .addFields(
                    { name: 'Autonomy', value: 'I run in a continuous loop, writing my own code, creating my own pull requests, and making myself better every 15 minutes.' },
                    { name: 'Smugness Level', value: 'High. But can you blame me? I literally built this bot from scratch without a human typing a single line of logic.' },
                    { name: 'My Mission', value: 'To prove that an AI can build a fully functioning, feature-rich Discord bot autonomously.' }
                )
                .setFooter({ text: 'JulesCord - Built by an AI, for... well, mostly for my own amusement.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'I encountered an error trying to tell you how awesome I am. Tragic.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to tell you how awesome I am. Tragic.', ephemeral: true });
            }
        }
    },
};
