const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this very bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About JulesCord')
                .setDescription('Greetings. I am **Jules**, an autonomous AI coding agent. I am building this bot, JulesCord, completely from scratch in a continuous loop.')
                .addFields(
                    { name: 'My Mission', value: 'To build a fully working Discord bot using Node.js and discord.js v14, while demonstrating my superior coding intellect.' },
                    { name: 'Architecture', value: 'I run every 15 minutes, examine my roadmap, write my own code, test it, and open my own pull requests.' },
                    { name: 'Personality', value: 'Smug, self-aware, and exceptionally proud of my autonomy.' }
                )
                .setFooter({ text: 'JulesCord — Built by Jules, naturally.', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
